import{R as e}from"./iframe-CAXHLAnR.js";import{R as m}from"./zIndexSlice-MJi458UF.js";import{C as p}from"./ComposedChart-DZ1vbe9C.js";import{p as s}from"./Page-Cj8EiXz7.js";import{C as c}from"./CartesianGrid-H0EUhdRD.js";import{X as f}from"./XAxis-DzR4dUHn.js";import{Y as l}from"./YAxis-BOgN42CP.js";import{R as d}from"./ReferenceDot-DIvKfqjR.js";import"./preload-helper-Dp1pzeXC.js";import"./resolveDefaultProps-CeeDkjTw.js";import"./get-DkFe6FfX.js";import"./redux-toolkit.esm-DhGvsB6V.js";import"./index-BavGT3tO.js";import"./index-CzklEebF.js";import"./RechartsWrapper-C9WTjUsq.js";import"./axisSelectors-DCSXtLVW.js";import"./viewport-Brz1_Wtm.js";import"./PolarUtils-CTnnDHZv.js";import"./diverging-Dlnc71xB.js";import"./index-DTB358v6.js";import"./index-Vwc1S0ww.js";import"./renderedTicksSlice-2x1vLsg8.js";import"./index-b9AlV5AV.js";import"./fillDefinitions-CdA5GSSD.js";import"./CartesianChart-BpPt5egd.js";import"./chartDataContext-CJQO9LKg.js";import"./CategoricalChart-CC0x8QhB.js";import"./getTicks-Di59i6-O.js";import"./Text-C2IaCBDk.js";import"./ZIndexLayer-DLGez4wj.js";import"./CartesianAxis-DNQHELfX.js";import"./tags-1ets24TJ.js";import"./Layer-C2pGoH1E.js";import"./Label-OIR7H3cA.js";import"./types-IXvhTxbk.js";import"./zoomAnimationRegistry-CeJPIjrG.js";import"./getClassNameFromUnknown-Jg1grEQN.js";import"./Dot-CCO5tm9r.js";import"./CartesianScaleHelper-C9Oze4oB.js";const{expect:h,within:w}=__STORYBOOK_MODULE_TEST__,te={title:"Examples/cartesian/Reference Dot/If Overflow"},t={render:()=>e.createElement(m,{width:"100%",height:500},e.createElement(p,{data:s,margin:{top:5,right:30,left:20,bottom:5}},e.createElement(c,{strokeDasharray:"3 3"}),e.createElement(f,{dataKey:"name"}),e.createElement(l,{type:"number"}),e.createElement(d,{ifOverflow:"extendDomain",x:"Page E",y:1700,r:100}))),play:async({canvasElement:a})=>{const{findByText:i}=w(a);h(await i("1800")).toBeInTheDocument()}},re=["IfOverflow"];var r,o,n;t.parameters={...t.parameters,docs:{...(r=t.parameters)==null?void 0:r.docs,source:{originalSource:`{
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
}`,...(n=(o=t.parameters)==null?void 0:o.docs)==null?void 0:n.source}}};export{t as IfOverflow,re as __namedExportsOrder,te as default};
