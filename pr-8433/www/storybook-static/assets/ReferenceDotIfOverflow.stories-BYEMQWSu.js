import{R as e}from"./iframe-_vWdhhdZ.js";import{R as m}from"./zIndexSlice-vISoB9ZV.js";import{C as s}from"./ComposedChart-2muO0P-P.js";import{p}from"./Page-Cj8EiXz7.js";import{C as c}from"./CartesianGrid-CH1NueSj.js";import{X as f}from"./XAxis-Cm66gSiz.js";import{Y as l}from"./YAxis-CJSP005x.js";import{R as d}from"./ReferenceDot-eYadUims.js";import"./preload-helper-Dp1pzeXC.js";import"./resolveDefaultProps-DMSFLxT2.js";import"./get-cmkoey9f.js";import"./redux-toolkit.esm-Du94eVF-.js";import"./index-D92F-wkQ.js";import"./index-Cs4a8RzT.js";import"./RechartsWrapper-BI0sLHyp.js";import"./axisSelectors-CUI3lld9.js";import"./polarAxisSelectors-drBpGFwH.js";import"./PolarUtils-CTnnDHZv.js";import"./diverging-UjbocUkm.js";import"./index-FzRPuqlk.js";import"./index-C3tR4S-D.js";import"./renderedTicksSlice-CyYueLvO.js";import"./index-D_xtcR2G.js";import"./fillDefinitions-DUYiNao8.js";import"./CartesianChart-CYXfaR9O.js";import"./chartDataContext-CNASIaEl.js";import"./CategoricalChart-B4Za4N1a.js";import"./CartesianAxis-CisFfu4Z.js";import"./Layer-DETHE3SN.js";import"./Text-DPHt1UX_.js";import"./ZIndexLayer-DhrYxn8U.js";import"./Label-CHa8f8_1.js";import"./types-BCLHk2vN.js";import"./getClassNameFromUnknown-Jg1grEQN.js";import"./isBuffer-4us00J3R.js";import"./Dot-CmUF4xz3.js";import"./CartesianScaleHelper-C9Oze4oB.js";const{expect:h,within:w}=__STORYBOOK_MODULE_TEST__,$={title:"Examples/cartesian/Reference Dot/If Overflow"},t={render:()=>e.createElement(m,{width:"100%",height:500},e.createElement(s,{data:p,margin:{top:5,right:30,left:20,bottom:5}},e.createElement(c,{strokeDasharray:"3 3"}),e.createElement(f,{dataKey:"name"}),e.createElement(l,{type:"number"}),e.createElement(d,{ifOverflow:"extendDomain",x:"Page E",y:1700,r:100}))),play:async({canvasElement:a})=>{const{findByText:i}=w(a);h(await i("1800")).toBeInTheDocument()}},ee=["IfOverflow"];var r,n,o;t.parameters={...t.parameters,docs:{...(r=t.parameters)==null?void 0:r.docs,source:{originalSource:`{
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
