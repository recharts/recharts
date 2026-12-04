import{R as e}from"./iframe-CkghGc69.js";import{R as s}from"./zIndexSlice-CbuU-qtN.js";import{C as p}from"./ComposedChart-BpNB6-4z.js";import{p as c}from"./Page-Cj8EiXz7.js";import{C as f}from"./CartesianGrid-CqYEXEHQ.js";import{X as d}from"./XAxis-DVA0XqZA.js";import{Y as l}from"./YAxis-BkQwoS-x.js";import{R as h}from"./ReferenceArea-C6JxThMJ.js";import"./preload-helper-Dp1pzeXC.js";import"./resolveDefaultProps-B9r4YQbX.js";import"./get-cmkoey9f.js";import"./redux-toolkit.esm-C2TX7JrN.js";import"./index-BS5Xodv3.js";import"./index-chSOPKdE.js";import"./RechartsWrapper-B9meaEX6.js";import"./axisSelectors-DWeWAfIG.js";import"./polarAxisSelectors-HJwF7b7F.js";import"./PolarUtils-CTnnDHZv.js";import"./diverging-xkk5Lrdr.js";import"./index-D4e2OEcr.js";import"./index-BrFZa8Gt.js";import"./renderedTicksSlice-BbCnJOAS.js";import"./index-C35dWWnb.js";import"./fillDefinitions-By2o57H2.js";import"./CartesianChart-D3RMcRfW.js";import"./chartDataContext-BmVWOha9.js";import"./CategoricalChart-CceF3EL8.js";import"./CartesianAxis-DByG4XpA.js";import"./Layer-DMCYltUk.js";import"./Text-lNoWGpxU.js";import"./ZIndexLayer-BpVl2K-N.js";import"./Label-o4i-pj7T.js";import"./types-xBZN9QZD.js";import"./getClassNameFromUnknown-Jg1grEQN.js";import"./isBuffer-4us00J3R.js";import"./Rectangle-Ppl-hx6K.js";import"./useAnimationId-Bt908mbB.js";import"./util-Dxo8gN5i.js";import"./CartesianScaleHelper-C9Oze4oB.js";const{expect:n,within:x}=__STORYBOOK_MODULE_TEST__,te={title:"Examples/cartesian/Reference Area/If Overflow"},t={render:()=>e.createElement(s,{width:"100%",height:500},e.createElement(p,{data:c,margin:{top:5,right:30,left:20,bottom:5}},e.createElement(f,{strokeDasharray:"3 3"}),e.createElement(d,{dataKey:"name"}),e.createElement(l,{type:"number"}),e.createElement(h,{x1:"Page B",x2:"Page E",y1:1890,y2:-1e3,stroke:"red",strokeOpacity:.3,ifOverflow:"extendDomain"}))),play:async({canvasElement:m})=>{const{findByText:r}=x(m);n(await r("1900")).toBeInTheDocument(),n(await r("-950")).toBeInTheDocument()}},re=["IfOverflow"];var o,a,i;t.parameters={...t.parameters,docs:{...(o=t.parameters)==null?void 0:o.docs,source:{originalSource:`{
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
          <ReferenceArea x1="Page B" x2="Page E" y1={1890} y2={-1000} stroke="red" strokeOpacity={0.3} ifOverflow="extendDomain" />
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
    expect(await findByText('1900')).toBeInTheDocument();
    expect(await findByText('-950')).toBeInTheDocument();
  }
}`,...(i=(a=t.parameters)==null?void 0:a.docs)==null?void 0:i.source}}};export{t as IfOverflow,re as __namedExportsOrder,te as default};
