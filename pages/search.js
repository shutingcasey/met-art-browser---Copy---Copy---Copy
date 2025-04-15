import { useForm } from 'react-hook-form';
import { useRouter } from 'next/router';
import { Row, Col, Form, Button } from 'react-bootstrap';
import PageHeader from '@/components/PageHeader';

import { useAtom } from 'jotai';
import { searchHistoryAtom } from '@/store'; // ✅ 引入 atom

export default function AdvancedSearch() {
  const router = useRouter();
  const { register, handleSubmit, formState: { errors } } = useForm();

  
  const [searchHistory, setSearchHistory] = useAtom(searchHistoryAtom); // ✅ 使用 atom

  const submitForm = (data) => {
    let queryString = `searchBy=${data.searchBy}`;
    if (data.geoLocation) queryString += `&geoLocation=${data.geoLocation}`;
    if (data.medium) queryString += `&medium=${data.medium}`;
    queryString += `&isOnView=${data.isOnView}`;
    queryString += `&isHighlight=${data.isHighlight}`;
    queryString += `&q=${data.q}`;

    setSearchHistory((current) => [...current, queryString]); // ✅ 加入搜尋紀錄
    router.push(`/artwork?${queryString}`);
  };

  return (
    <>
      <PageHeader text="Advanced Search" />
      <Form onSubmit={handleSubmit(submitForm)}>
        <Row>
          <Col md={6}>
            <Form.Group className="mb-3">
              <Form.Label>Search Query</Form.Label>
              <Form.Control
                type="text"
                {...register("q", { required: true })}
                className={errors.q ? "is-invalid" : ""}
              />
            </Form.Group>
          </Col>
          <Col md={6}>
            <Form.Group className="mb-3">
              <Form.Label>Search By</Form.Label>
              <Form.Select {...register("searchBy")}>
                <option value="title">Title</option>
                <option value="tags">Tags</option>
                <option value="artistOrCulture">Artist or Culture</option>
              </Form.Select>
            </Form.Group>
          </Col>
        </Row>
        <Row>
          <Col md={6}>
            <Form.Group className="mb-3">
              <Form.Label>Geo Location</Form.Label>
              <Form.Control type="text" {...register("geoLocation")} />
              <Form.Text className="text-muted">
                Case Sensitive. Examples: Egypt, Paris, New York, etc.
              </Form.Text>
            </Form.Group>
          </Col>
          <Col md={6}>
            <Form.Group className="mb-3">
              <Form.Label>Medium</Form.Label>
              <Form.Control type="text" {...register("medium")} />
              <Form.Text className="text-muted">
                Case Sensitive. Examples: Paintings, Sculpture, etc.
              </Form.Text>
            </Form.Group>
          </Col>
        </Row>
        <Row>
          <Col>
            <Form.Check
              type="checkbox"
              label="Highlighted"
              {...register("isHighlight")}
            />
            <Form.Check
              type="checkbox"
              label="Currently on View"
              {...register("isOnView")}
            />
          </Col>
        </Row>
        <br />
        <Button variant="primary" type="submit">
          Search
        </Button>
      </Form>
    </>
  );
}
