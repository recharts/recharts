import{R as e}from"./iframe-BOgrKW5Q.js";import{R as m}from"./zIndexSlice-N-oPoeNZ.js";import{C as p}from"./ComposedChart-i3LbACFF.js";import{p as s}from"./Page-Cj8EiXz7.js";import{C as c}from"./CartesianGrid-DzC55DtM.js";import{X as f}from"./XAxis-o6839kPS.js";import{Y as l}from"./YAxis-BzUeWmpd.js";import{R as d}from"./ReferenceDot-BLE8NRav.js";import"./preload-helper-Dp1pzeXC.js";import"./resolveDefaultProps-DVCZnWan.js";import"./get-DkFe6FfX.js";import"./redux-toolkit.esm-CTktEFp1.js";import"./index-XSkX4Yj2.js";import"./index-DKx_APnN.js";import"./RechartsWrapper-CnSFajFd.js";import"./axisSelectors-BFmNbKJY.js";import"./viewport-BgZW9aeI.js";import"./PolarUtils-CTnnDHZv.js";import"./diverging-Dlnc71xB.js";import"./index-0ltH5LyG.js";import"./index-Cw9OG3lg.js";import"./renderedTicksSlice-BoqtLKAw.js";import"./index-C9EcvdRa.js";import"./fillDefinitions-DT1SChyW.js";import"./CartesianChart-CbboiLLj.js";import"./chartDataContext-bkxFiatM.js";import"./CategoricalChart-J0fhAPcX.js";import"./getTicks-Dfin1B7i.js";import"./Text-COKSbBC_.js";import"./ZIndexLayer-DCJsbedZ.js";import"./CartesianAxis-CqVCdZCJ.js";import"./tags-1ets24TJ.js";import"./Layer-BFpkFV5I.js";import"./Label-ZOiKSlo9.js";import"./types-rP7hHPvr.js";import"./zoomAnimationRegistry-DRGGD9rM.js";import"./getClassNameFromUnknown-Jg1grEQN.js";import"./Dot-DmpNYjZm.js";import"./CartesianScaleHelper-C9Oze4oB.js";const{expect:h,within:w}=__STORYBOOK_MODULE_TEST__,te={title:"Examples/cartesian/Reference Dot/If Overflow"},t={render:()=>e.createElement(m,{width:"100%",height:500},e.createElement(p,{data:s,margin:{top:5,right:30,left:20,bottom:5}},e.createElement(c,{strokeDasharray:"3 3"}),e.createElement(f,{dataKey:"name"}),e.createElement(l,{type:"number"}),e.createElement(d,{ifOverflow:"extendDomain",x:"Page E",y:1700,r:100}))),play:async({canvasElement:a})=>{const{findByText:i}=w(a);h(await i("1800")).toBeInTheDocument()}},re=["IfOverflow"];var r,o,n;t.parameters={...t.parameters,docs:{...(r=t.parameters)==null?void 0:r.docs,source:{originalSource:`{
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
