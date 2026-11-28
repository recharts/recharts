import{R as e}from"./iframe-CEOcKmGw.js";import{R as a}from"./zIndexSlice-CiEef8XQ.js";import{C as p}from"./ComposedChart-J85IyTIf.js";import{p as s}from"./Page-Cj8EiXz7.js";import{C as c}from"./CartesianGrid-Cwk4TZIm.js";import{X as f}from"./XAxis-B26ovWKq.js";import{Y as l}from"./YAxis-CKsx6WO7.js";import{L as d}from"./Line-CoBlTWiJ.js";import{R as h}from"./ReferenceLine-Bc-ClmD6.js";import"./preload-helper-Dp1pzeXC.js";import"./resolveDefaultProps-DYr_xqfR.js";import"./get-CjriyByo.js";import"./redux-toolkit.esm-DC-2ZmEE.js";import"./index-BhfBOJlX.js";import"./index-B4GxfADJ.js";import"./RechartsWrapper-BhJ1CvlL.js";import"./axisSelectors-CJM_8ex7.js";import"./polarAxisSelectors-DzXEN5ID.js";import"./PolarUtils-CTnnDHZv.js";import"./diverging-C6Ieh2d1.js";import"./index-hUnwMjRM.js";import"./index-B3ZQyVBm.js";import"./renderedTicksSlice-Cm6rCEUi.js";import"./index-BUv9-mmF.js";import"./fillDefinitions-Dv-gC2h3.js";import"./CartesianChart-Cviz3rby.js";import"./chartDataContext-s_ipfXiv.js";import"./CategoricalChart-B3nyurDN.js";import"./CartesianAxis-C2htIN8U.js";import"./Layer-CilNGxkP.js";import"./Text-DjdyS2vT.js";import"./ZIndexLayer-HS0bB4v1.js";import"./Label-117eeUsO.js";import"./types-zV1beHdF.js";import"./getClassNameFromUnknown-Jg1grEQN.js";import"./isBuffer-AZzsDYE7.js";import"./getRadiusAndStrokeWidthFromDot-vYQw6F4M.js";import"./Curve-B0hLVS70.js";import"./step-BYzj8C4b.js";import"./path-BBMZd4YL.js";import"./dataEntryStyles-ByiL-qaM.js";import"./ActivePoints-bOiEw6ra.js";import"./Dot-DbijbEhZ.js";import"./activeStyles-B6KbGipm.js";import"./useAnimationId-CQ4Nd2U5.js";import"./Symbols-DY5sZ9R9.js";import"./symbol-DSNnbMmd.js";import"./ErrorBarContext-B1CZAmJd.js";import"./SetGraphicalItem-C7zOwGOP.js";import"./ActiveShapeUtils-DIYH2Axb.js";import"./useEffectiveDataKey-C51dosGN.js";import"./CartesianScaleHelper-C9Oze4oB.js";const{expect:w,within:v}=__STORYBOOK_MODULE_TEST__,we={title:"Examples/cartesian/ReferenceLine/ReferenceLineIfOverflow"},t={render:()=>e.createElement(a,{width:"100%",height:500},e.createElement(p,{data:s,margin:{top:5,right:30,left:20,bottom:5}},e.createElement(c,{strokeDasharray:"3 3"}),e.createElement(f,{dataKey:"name"}),e.createElement(l,{type:"number"}),e.createElement(d,{dataKey:"uv"}),e.createElement(h,{ifOverflow:"extendDomain",y:1700}))),play:async({canvasElement:i})=>{const{findByText:m}=v(i);w(await m("1800")).toBeInTheDocument()}},ve=["IfOverflow"];var r,o,n;t.parameters={...t.parameters,docs:{...(r=t.parameters)==null?void 0:r.docs,source:{originalSource:`{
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
