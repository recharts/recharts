import{R as e}from"./iframe-CQuaaQSv.js";import{R as a}from"./zIndexSlice-C5I-uEoH.js";import{C as p}from"./ComposedChart-DWVs4jV5.js";import{p as s}from"./Page-Cj8EiXz7.js";import{C as c}from"./CartesianGrid-_5Dm3xch.js";import{X as f}from"./XAxis-BuuOQkq9.js";import{Y as l}from"./YAxis-wxb4Z8tl.js";import{L as d}from"./Line-B5IsELgn.js";import{R as h}from"./ReferenceLine-CMCUpTvK.js";import"./preload-helper-Dp1pzeXC.js";import"./resolveDefaultProps-Dprj5PkH.js";import"./get-cmkoey9f.js";import"./redux-toolkit.esm-pvC8BMuV.js";import"./index-Bem2MteB.js";import"./index-Cwr4otIo.js";import"./RechartsWrapper-Dwz3ECS1.js";import"./axisSelectors-BJIIFl54.js";import"./polarAxisSelectors-CGtyaYM2.js";import"./PolarUtils-CTnnDHZv.js";import"./diverging-BbHLbzU6.js";import"./index-CzxOIivO.js";import"./index-DUk2H0h2.js";import"./renderedTicksSlice-wbpwCAkG.js";import"./index-ShFesvcg.js";import"./fillDefinitions-DBX3Yw5f.js";import"./CartesianChart-DjBIsyA2.js";import"./chartDataContext-jpYIoNkJ.js";import"./CategoricalChart-DhRBBf0O.js";import"./CartesianAxis-D9yAbVjh.js";import"./Layer-GLRo6Owp.js";import"./Text-C8B-NUiD.js";import"./ZIndexLayer-eVgYGXZX.js";import"./Label-C3fvmerU.js";import"./types-owfhHpOI.js";import"./getClassNameFromUnknown-Jg1grEQN.js";import"./isBuffer-4us00J3R.js";import"./getRadiusAndStrokeWidthFromDot-CO3CkPcv.js";import"./Curve-DfIS4ImX.js";import"./step-FQ1TZDPI.js";import"./path-BBMZd4YL.js";import"./useZoomAwareAnimation-7qGZkiyF.js";import"./dataEntryStyles-CCzpohsb.js";import"./ActivePoints-Buh4mopN.js";import"./Dot-DXg1Zydw.js";import"./activeStyles-Bu2Fpkow.js";import"./useAnimationId-CVfQoKGE.js";import"./Symbols-CIeAZCS1.js";import"./symbol-ML8ApK38.js";import"./ErrorBarContext-CfiGMsix.js";import"./SetGraphicalItem-C7m07YTX.js";import"./ActiveShapeUtils-Cy83hYLz.js";import"./useEffectiveDataKey-D3qaHpoL.js";import"./CartesianScaleHelper-C9Oze4oB.js";const{expect:w,within:v}=__STORYBOOK_MODULE_TEST__,ve={title:"Examples/cartesian/ReferenceLine/ReferenceLineIfOverflow"},t={render:()=>e.createElement(a,{width:"100%",height:500},e.createElement(p,{data:s,margin:{top:5,right:30,left:20,bottom:5}},e.createElement(c,{strokeDasharray:"3 3"}),e.createElement(f,{dataKey:"name"}),e.createElement(l,{type:"number"}),e.createElement(d,{dataKey:"uv"}),e.createElement(h,{ifOverflow:"extendDomain",y:1700}))),play:async({canvasElement:i})=>{const{findByText:m}=v(i);w(await m("1800")).toBeInTheDocument()}},ye=["IfOverflow"];var r,o,n;t.parameters={...t.parameters,docs:{...(r=t.parameters)==null?void 0:r.docs,source:{originalSource:`{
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
