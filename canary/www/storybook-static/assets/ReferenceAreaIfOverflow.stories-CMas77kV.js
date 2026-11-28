import{R as e}from"./iframe-CEOcKmGw.js";import{R as s}from"./zIndexSlice-CiEef8XQ.js";import{C as p}from"./ComposedChart-J85IyTIf.js";import{p as c}from"./Page-Cj8EiXz7.js";import{C as f}from"./CartesianGrid-Cwk4TZIm.js";import{X as d}from"./XAxis-B26ovWKq.js";import{Y as l}from"./YAxis-CKsx6WO7.js";import{R as h}from"./ReferenceArea-CzBriPZ2.js";import"./preload-helper-Dp1pzeXC.js";import"./resolveDefaultProps-DYr_xqfR.js";import"./get-CjriyByo.js";import"./redux-toolkit.esm-DC-2ZmEE.js";import"./index-BhfBOJlX.js";import"./index-B4GxfADJ.js";import"./RechartsWrapper-BhJ1CvlL.js";import"./axisSelectors-CJM_8ex7.js";import"./polarAxisSelectors-DzXEN5ID.js";import"./PolarUtils-CTnnDHZv.js";import"./diverging-C6Ieh2d1.js";import"./index-hUnwMjRM.js";import"./index-B3ZQyVBm.js";import"./renderedTicksSlice-Cm6rCEUi.js";import"./index-BUv9-mmF.js";import"./fillDefinitions-Dv-gC2h3.js";import"./CartesianChart-Cviz3rby.js";import"./chartDataContext-s_ipfXiv.js";import"./CategoricalChart-B3nyurDN.js";import"./CartesianAxis-C2htIN8U.js";import"./Layer-CilNGxkP.js";import"./Text-DjdyS2vT.js";import"./ZIndexLayer-HS0bB4v1.js";import"./Label-117eeUsO.js";import"./types-zV1beHdF.js";import"./getClassNameFromUnknown-Jg1grEQN.js";import"./isBuffer-AZzsDYE7.js";import"./Rectangle-C_WTZRsn.js";import"./useAnimationId-CQ4Nd2U5.js";import"./util-Dxo8gN5i.js";import"./CartesianScaleHelper-C9Oze4oB.js";const{expect:n,within:x}=__STORYBOOK_MODULE_TEST__,te={title:"Examples/cartesian/Reference Area/If Overflow"},t={render:()=>e.createElement(s,{width:"100%",height:500},e.createElement(p,{data:c,margin:{top:5,right:30,left:20,bottom:5}},e.createElement(f,{strokeDasharray:"3 3"}),e.createElement(d,{dataKey:"name"}),e.createElement(l,{type:"number"}),e.createElement(h,{x1:"Page B",x2:"Page E",y1:1890,y2:-1e3,stroke:"red",strokeOpacity:.3,ifOverflow:"extendDomain"}))),play:async({canvasElement:m})=>{const{findByText:r}=x(m);n(await r("1900")).toBeInTheDocument(),n(await r("-950")).toBeInTheDocument()}},re=["IfOverflow"];var o,a,i;t.parameters={...t.parameters,docs:{...(o=t.parameters)==null?void 0:o.docs,source:{originalSource:`{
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
