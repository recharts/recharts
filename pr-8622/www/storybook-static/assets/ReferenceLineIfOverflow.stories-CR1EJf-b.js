import{R as e}from"./iframe-C045b97_.js";import{R as a}from"./zIndexSlice-CUGTgTRL.js";import{C as p}from"./ComposedChart-r4Mk1O-U.js";import{p as s}from"./Page-Cj8EiXz7.js";import{C as c}from"./CartesianGrid-BjBEuQKs.js";import{X as f}from"./XAxis-CTG_vPGs.js";import{Y as l}from"./YAxis-0rWQzQ9_.js";import{L as d}from"./Line-B1buS1w2.js";import{R as h}from"./ReferenceLine-DtPfyMV4.js";import"./preload-helper-Dp1pzeXC.js";import"./resolveDefaultProps-C2Cw5hPn.js";import"./get-DkFe6FfX.js";import"./redux-toolkit.esm-BAf6EHAk.js";import"./index-Co97z7da.js";import"./index-BLdZTOCx.js";import"./RechartsWrapper-BRblSMFy.js";import"./axisSelectors-B1vzaFTB.js";import"./polarAxisSelectors-Cih1s9j3.js";import"./PolarUtils-CTnnDHZv.js";import"./diverging-DjXyNMUD.js";import"./index-CB3dQIh5.js";import"./index-BEa3bH68.js";import"./renderedTicksSlice-DFxxuamw.js";import"./index-CgzoDGXe.js";import"./fillDefinitions-D4D1ctI8.js";import"./CartesianChart-D06Ksf-z.js";import"./chartDataContext-C_48pjhs.js";import"./CategoricalChart-DvdJLOEG.js";import"./CartesianAxis-BwACzoht.js";import"./tags-1ets24TJ.js";import"./Layer-Dhd6qB_4.js";import"./Text-DScYN5Jc.js";import"./ZIndexLayer-DBn4yI0J.js";import"./Label-Bki_M3De.js";import"./types-vgBtEILQ.js";import"./getClassNameFromUnknown-Jg1grEQN.js";import"./getRadiusAndStrokeWidthFromDot-CuchiQM2.js";import"./Curve-BHwcHsn4.js";import"./step-CaF2SAdP.js";import"./path-BBMZd4YL.js";import"./useAnimationId-D26d14i4.js";import"./dataEntryStyles-D8gmWJAH.js";import"./ActivePoints-D70qAi7-.js";import"./Dot-BVrwjp3Z.js";import"./activeStyles-fEbFyB0x.js";import"./Symbols-DlWu-Eq9.js";import"./symbol-EE7LIu8N.js";import"./ErrorBarContext-j4ZXD7UD.js";import"./SetGraphicalItem-CM7EV7p8.js";import"./ActiveShapeUtils-DStI7q4C.js";import"./useEffectiveDataKey-Cr_1usDh.js";import"./CartesianScaleHelper-C9Oze4oB.js";const{expect:w,within:v}=__STORYBOOK_MODULE_TEST__,we={title:"Examples/cartesian/ReferenceLine/ReferenceLineIfOverflow"},t={render:()=>e.createElement(a,{width:"100%",height:500},e.createElement(p,{data:s,margin:{top:5,right:30,left:20,bottom:5}},e.createElement(c,{strokeDasharray:"3 3"}),e.createElement(f,{dataKey:"name"}),e.createElement(l,{type:"number"}),e.createElement(d,{dataKey:"uv"}),e.createElement(h,{ifOverflow:"extendDomain",y:1700}))),play:async({canvasElement:i})=>{const{findByText:m}=v(i);w(await m("1800")).toBeInTheDocument()}},ve=["IfOverflow"];var r,o,n;t.parameters={...t.parameters,docs:{...(r=t.parameters)==null?void 0:r.docs,source:{originalSource:`{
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
