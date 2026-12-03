import{R as e}from"./iframe-de_iHg7s.js";import{R as s}from"./zIndexSlice-BxYYqZ07.js";import{C as p}from"./ComposedChart-EO92AtHg.js";import{p as c}from"./Page-Cj8EiXz7.js";import{C as f}from"./CartesianGrid-BrtqsWJy.js";import{X as d}from"./XAxis-CaU4Jfox.js";import{Y as l}from"./YAxis-BAUXbMMh.js";import{R as h}from"./ReferenceArea-Bfm1GMc0.js";import"./preload-helper-Dp1pzeXC.js";import"./resolveDefaultProps-B3y8yVXc.js";import"./get-cmkoey9f.js";import"./redux-toolkit.esm-D33U7jXK.js";import"./index-DVX_qNoT.js";import"./index-DSF_1H5X.js";import"./RechartsWrapper-Bq99EamB.js";import"./axisSelectors-CNVKbFNz.js";import"./polarAxisSelectors-1GuFaS2O.js";import"./PolarUtils-CTnnDHZv.js";import"./diverging-DK4LpQ2Y.js";import"./index-DYoePCKx.js";import"./index-CW8QIe0z.js";import"./renderedTicksSlice-AjKaEQMd.js";import"./index-Ck8bdvFQ.js";import"./fillDefinitions-CPXFx2mX.js";import"./CartesianChart-9gDdvWTT.js";import"./chartDataContext-CAsA25n0.js";import"./CategoricalChart-DAms0fKp.js";import"./CartesianAxis-Bj6NpR-L.js";import"./Layer-D47fj02h.js";import"./Text-CRBpC81N.js";import"./ZIndexLayer-DR-wNcjM.js";import"./Label-CVnnmEII.js";import"./types-DjcqQXp1.js";import"./getClassNameFromUnknown-Jg1grEQN.js";import"./isBuffer-4us00J3R.js";import"./Rectangle-CgiK43hB.js";import"./useAnimationId-DG6sRNYx.js";import"./util-Dxo8gN5i.js";import"./CartesianScaleHelper-C9Oze4oB.js";const{expect:n,within:x}=__STORYBOOK_MODULE_TEST__,te={title:"Examples/cartesian/Reference Area/If Overflow"},t={render:()=>e.createElement(s,{width:"100%",height:500},e.createElement(p,{data:c,margin:{top:5,right:30,left:20,bottom:5}},e.createElement(f,{strokeDasharray:"3 3"}),e.createElement(d,{dataKey:"name"}),e.createElement(l,{type:"number"}),e.createElement(h,{x1:"Page B",x2:"Page E",y1:1890,y2:-1e3,stroke:"red",strokeOpacity:.3,ifOverflow:"extendDomain"}))),play:async({canvasElement:m})=>{const{findByText:r}=x(m);n(await r("1900")).toBeInTheDocument(),n(await r("-950")).toBeInTheDocument()}},re=["IfOverflow"];var o,a,i;t.parameters={...t.parameters,docs:{...(o=t.parameters)==null?void 0:o.docs,source:{originalSource:`{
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
