import{R as e}from"./iframe-CkghGc69.js";import{R as m}from"./zIndexSlice-CbuU-qtN.js";import{C as s}from"./ComposedChart-BpNB6-4z.js";import{p}from"./Page-Cj8EiXz7.js";import{C as c}from"./CartesianGrid-CqYEXEHQ.js";import{X as f}from"./XAxis-DVA0XqZA.js";import{Y as l}from"./YAxis-BkQwoS-x.js";import{R as d}from"./ReferenceDot-Do5y0ApK.js";import"./preload-helper-Dp1pzeXC.js";import"./resolveDefaultProps-B9r4YQbX.js";import"./get-cmkoey9f.js";import"./redux-toolkit.esm-C2TX7JrN.js";import"./index-BS5Xodv3.js";import"./index-chSOPKdE.js";import"./RechartsWrapper-B9meaEX6.js";import"./axisSelectors-DWeWAfIG.js";import"./polarAxisSelectors-HJwF7b7F.js";import"./PolarUtils-CTnnDHZv.js";import"./diverging-xkk5Lrdr.js";import"./index-D4e2OEcr.js";import"./index-BrFZa8Gt.js";import"./renderedTicksSlice-BbCnJOAS.js";import"./index-C35dWWnb.js";import"./fillDefinitions-By2o57H2.js";import"./CartesianChart-D3RMcRfW.js";import"./chartDataContext-BmVWOha9.js";import"./CategoricalChart-CceF3EL8.js";import"./CartesianAxis-DByG4XpA.js";import"./Layer-DMCYltUk.js";import"./Text-lNoWGpxU.js";import"./ZIndexLayer-BpVl2K-N.js";import"./Label-o4i-pj7T.js";import"./types-xBZN9QZD.js";import"./getClassNameFromUnknown-Jg1grEQN.js";import"./isBuffer-4us00J3R.js";import"./Dot-CRgOP1As.js";import"./CartesianScaleHelper-C9Oze4oB.js";const{expect:h,within:w}=__STORYBOOK_MODULE_TEST__,$={title:"Examples/cartesian/Reference Dot/If Overflow"},t={render:()=>e.createElement(m,{width:"100%",height:500},e.createElement(s,{data:p,margin:{top:5,right:30,left:20,bottom:5}},e.createElement(c,{strokeDasharray:"3 3"}),e.createElement(f,{dataKey:"name"}),e.createElement(l,{type:"number"}),e.createElement(d,{ifOverflow:"extendDomain",x:"Page E",y:1700,r:100}))),play:async({canvasElement:a})=>{const{findByText:i}=w(a);h(await i("1800")).toBeInTheDocument()}},ee=["IfOverflow"];var r,n,o;t.parameters={...t.parameters,docs:{...(r=t.parameters)==null?void 0:r.docs,source:{originalSource:`{
  render: () => {
    return <ResponsiveContainer width="100%" height={500}>
        <ComposedChart data={pageData} margin={{
        top: 5,
        right: 30,
        left: 20,
        bottom: 5
      }}>
          <CartesianGrid strokeDasharray="3 3" />
          <XAxis dataKey="name" />
          <YAxis type="number" />
          <ReferenceDot ifOverflow="extendDomain" x="Page E" y={1700} r={100} />
        </ComposedChart>
      </ResponsiveContainer>;
  },
  play: async ({
    canvasElement
  }: {
    canvasElement: HTMLElement;
  }) => {
    const {
      findByText
    } = within(canvasElement);
    /**
     * assert that when ifOverflow="extendDomain" 1900 becomes the new domain y-max.
     * this test will fail when the user changes the ifOverflow arg, but it will give us confidence
     * that 'extendDomain' behavior remains the same.
     */
    expect(await findByText('1800')).toBeInTheDocument();
  }
}`,...(o=(n=t.parameters)==null?void 0:n.docs)==null?void 0:o.source}}};export{t as IfOverflow,ee as __namedExportsOrder,$ as default};
