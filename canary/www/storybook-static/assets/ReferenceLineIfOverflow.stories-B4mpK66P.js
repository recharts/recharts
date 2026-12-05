import{R as e}from"./iframe-C1pyCcch.js";import{R as a}from"./zIndexSlice-C1Rae6p_.js";import{C as p}from"./ComposedChart-hvl3RjCO.js";import{p as s}from"./Page-Cj8EiXz7.js";import{C as c}from"./CartesianGrid-D9js935V.js";import{X as f}from"./XAxis-DbGKR5lJ.js";import{Y as l}from"./YAxis-VH3un6KO.js";import{L as d}from"./Line-CHDuXIua.js";import{R as h}from"./ReferenceLine-D1p08oPQ.js";import"./preload-helper-Dp1pzeXC.js";import"./resolveDefaultProps-B9BYL8n2.js";import"./get-cmkoey9f.js";import"./redux-toolkit.esm-DTYrOhyA.js";import"./index-DdM3JE5G.js";import"./index-6DTGJq-f.js";import"./RechartsWrapper-Db61tT9C.js";import"./axisSelectors-DmJv5GRZ.js";import"./polarAxisSelectors-CJHjZ6_1.js";import"./PolarUtils-CTnnDHZv.js";import"./diverging-BgGxxXYf.js";import"./index-ewBaUhQx.js";import"./index-Dv59JsV_.js";import"./renderedTicksSlice-DSXOejuw.js";import"./index-mEALMvEY.js";import"./fillDefinitions-PVivm0Ye.js";import"./CartesianChart-D_dG8ovf.js";import"./chartDataContext-1Yfghd8A.js";import"./CategoricalChart-wnpAiOSE.js";import"./CartesianAxis-C6DwUoyV.js";import"./Layer-5cMTCIQJ.js";import"./Text-DjKep7uN.js";import"./ZIndexLayer-6aXinCzo.js";import"./Label-D3sKffMs.js";import"./types-DaZ4GUcu.js";import"./getClassNameFromUnknown-Jg1grEQN.js";import"./isBuffer-4us00J3R.js";import"./getRadiusAndStrokeWidthFromDot-BPQzf5Li.js";import"./Curve-CONY8P7G.js";import"./step-DabfiJD7.js";import"./path-BBMZd4YL.js";import"./useZoomAwareAnimation-CSft-vj7.js";import"./dataEntryStyles-D53-tWl_.js";import"./ActivePoints-htw3t2Vk.js";import"./Dot-DUFuEupD.js";import"./activeStyles-cmFRM3YF.js";import"./useAnimationId-DVsXdOj1.js";import"./Symbols-DRQa9dOI.js";import"./symbol-BqThsJOl.js";import"./ErrorBarContext-DOVXvIf5.js";import"./SetGraphicalItem-Bg0pJjJC.js";import"./ActiveShapeUtils-CyGHN45S.js";import"./useEffectiveDataKey-D04ka6FV.js";import"./CartesianScaleHelper-C9Oze4oB.js";const{expect:w,within:v}=__STORYBOOK_MODULE_TEST__,ve={title:"Examples/cartesian/ReferenceLine/ReferenceLineIfOverflow"},t={render:()=>e.createElement(a,{width:"100%",height:500},e.createElement(p,{data:s,margin:{top:5,right:30,left:20,bottom:5}},e.createElement(c,{strokeDasharray:"3 3"}),e.createElement(f,{dataKey:"name"}),e.createElement(l,{type:"number"}),e.createElement(d,{dataKey:"uv"}),e.createElement(h,{ifOverflow:"extendDomain",y:1700}))),play:async({canvasElement:i})=>{const{findByText:m}=v(i);w(await m("1800")).toBeInTheDocument()}},ye=["IfOverflow"];var r,o,n;t.parameters={...t.parameters,docs:{...(r=t.parameters)==null?void 0:r.docs,source:{originalSource:`{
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
}`,...(n=(o=t.parameters)==null?void 0:o.docs)==null?void 0:n.source}}};export{t as IfOverflow,ye as __namedExportsOrder,ve as default};
