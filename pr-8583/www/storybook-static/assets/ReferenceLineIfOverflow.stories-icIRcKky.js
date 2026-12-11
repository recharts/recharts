import{R as e}from"./iframe-BCSeGXH-.js";import{R as a}from"./zIndexSlice-BsLI28d2.js";import{C as p}from"./ComposedChart-DZeYvfzz.js";import{p as s}from"./Page-Cj8EiXz7.js";import{C as c}from"./CartesianGrid-B62jDdXH.js";import{X as f}from"./XAxis-BAc2fKcs.js";import{Y as l}from"./YAxis-DMNZBjkB.js";import{L as d}from"./Line-L79Sk7IV.js";import{R as h}from"./ReferenceLine-CzIzUP0u.js";import"./preload-helper-Dp1pzeXC.js";import"./resolveDefaultProps-C1FTWPv8.js";import"./get-DkFe6FfX.js";import"./redux-toolkit.esm-DRCgzMSh.js";import"./index-nJpALAPJ.js";import"./index-CN-7q8K-.js";import"./RechartsWrapper-BzNRmi5s.js";import"./axisSelectors-BLLpQPwB.js";import"./polarAxisSelectors-CuuXhQkS.js";import"./PolarUtils-CTnnDHZv.js";import"./diverging-DjXyNMUD.js";import"./index-Bo5YB0HF.js";import"./index-B4pkJZky.js";import"./renderedTicksSlice-BWZ5D3nw.js";import"./index-CsXjfxL8.js";import"./fillDefinitions-EzdXQGaD.js";import"./CartesianChart-CLuV8LN2.js";import"./chartDataContext-BxajOORo.js";import"./CategoricalChart-DVAFXxZT.js";import"./CartesianAxis-QvGKuGSv.js";import"./tags-1ets24TJ.js";import"./Layer-DSQHAp76.js";import"./Text-CAa9_-mN.js";import"./ZIndexLayer-BvtYzSGt.js";import"./Label-BVkLvt1k.js";import"./types-BhYsPHJf.js";import"./getClassNameFromUnknown-Jg1grEQN.js";import"./getRadiusAndStrokeWidthFromDot-7vvaAohl.js";import"./Curve-en4BisUf.js";import"./step-CHw4S6Ov.js";import"./path-BBMZd4YL.js";import"./useAnimationId-D6ntiiDx.js";import"./dataEntryStyles-BMQy8YoN.js";import"./ActivePoints-CrzRfpbw.js";import"./Dot-Btum6z-u.js";import"./activeStyles-YJNcFyvu.js";import"./Symbols-BCOCoyME.js";import"./symbol-BC9nP4je.js";import"./ErrorBarContext-lZafSI9S.js";import"./SetGraphicalItem-s-qMPmtE.js";import"./ActiveShapeUtils-B1ky8bse.js";import"./useEffectiveDataKey-DoImFCMH.js";import"./CartesianScaleHelper-C9Oze4oB.js";const{expect:w,within:v}=__STORYBOOK_MODULE_TEST__,we={title:"Examples/cartesian/ReferenceLine/ReferenceLineIfOverflow"},t={render:()=>e.createElement(a,{width:"100%",height:500},e.createElement(p,{data:s,margin:{top:5,right:30,left:20,bottom:5}},e.createElement(c,{strokeDasharray:"3 3"}),e.createElement(f,{dataKey:"name"}),e.createElement(l,{type:"number"}),e.createElement(d,{dataKey:"uv"}),e.createElement(h,{ifOverflow:"extendDomain",y:1700}))),play:async({canvasElement:i})=>{const{findByText:m}=v(i);w(await m("1800")).toBeInTheDocument()}},ve=["IfOverflow"];var r,o,n;t.parameters={...t.parameters,docs:{...(r=t.parameters)==null?void 0:r.docs,source:{originalSource:`{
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
          <Line dataKey="uv" />
          <ReferenceLine ifOverflow="extendDomain" y={1700} />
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
     * assert that when ifOverflow="extendDomain" 1800 becomes the new domain y-max.
     * this test will fail when the user changes the ifOverflow arg, but it will give us confidence
     * that 'extendDomain' behavior remains the same.
     */
    expect(await findByText('1800')).toBeInTheDocument();
  }
}`,...(n=(o=t.parameters)==null?void 0:o.docs)==null?void 0:n.source}}};export{t as IfOverflow,ve as __namedExportsOrder,we as default};
