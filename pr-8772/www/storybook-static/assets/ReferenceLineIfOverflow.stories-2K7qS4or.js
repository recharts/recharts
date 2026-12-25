import{R as e}from"./iframe-BAEdY-UB.js";import{R as a}from"./zIndexSlice-CEDOkPPZ.js";import{C as p}from"./ComposedChart-DNmsZsI_.js";import{p as s}from"./Page-Cj8EiXz7.js";import{C as c}from"./CartesianGrid-Bb8dhJsW.js";import{X as f}from"./XAxis-C9ZwEMKN.js";import{Y as l}from"./YAxis-DX4pgh1O.js";import{L as d}from"./Line-CKDlEIDS.js";import{R as h}from"./ReferenceLine-CuIIboab.js";import"./preload-helper-Dp1pzeXC.js";import"./resolveDefaultProps-20xA80er.js";import"./get-DkFe6FfX.js";import"./redux-toolkit.esm-I56mrx0Y.js";import"./index-C-VClllc.js";import"./index-Dkxh3UPc.js";import"./RechartsWrapper-B28CHJLe.js";import"./axisSelectors-CbO8QMxl.js";import"./polarAxisSelectors-BzYcvrR9.js";import"./PolarUtils-CTnnDHZv.js";import"./diverging-Dlnc71xB.js";import"./index-DK2LWjxp.js";import"./index-DCFln26a.js";import"./renderedTicksSlice-DsHYbH00.js";import"./index-DFgTYTsf.js";import"./fillDefinitions-_YsnRtdK.js";import"./CartesianChart-DuCkXIFL.js";import"./chartDataContext-BX2fpsZF.js";import"./CategoricalChart-1APGZb1y.js";import"./CartesianAxis-CobFRwgc.js";import"./tags-1ets24TJ.js";import"./Layer-VosZ5swt.js";import"./Text-uykBUvNg.js";import"./ZIndexLayer-bmBFPXSo.js";import"./Label-GMmpwBsH.js";import"./types-IWSV7bPH.js";import"./getClassNameFromUnknown-Jg1grEQN.js";import"./once-Cymp7K-m.js";import"./Curve-D5VS5N5T.js";import"./step-CN2FWmKv.js";import"./path-BBMZd4YL.js";import"./zoomAnimationRegistry-CkEfY7eA.js";import"./useAnimationId-Dc2-r9ta.js";import"./dataEntryStyles-C4CCoXBA.js";import"./ActivePoints-Cau1NRfm.js";import"./Dot-Bw2xpxIB.js";import"./Symbols-BR_p2Zmb.js";import"./symbol-8u8v2_wE.js";import"./activeStyles-DMH_0hNp.js";import"./ErrorBarContext-o8ks4Ty_.js";import"./SetGraphicalItem-Dg7NWyxH.js";import"./useIsDotOffScreen-BE-p09pM.js";import"./ActiveShapeUtils-W58So4Bm.js";import"./useEffectiveDataKey-C0A5jIIW.js";import"./CartesianScaleHelper-C9Oze4oB.js";const{expect:w,within:v}=__STORYBOOK_MODULE_TEST__,ye={title:"Examples/cartesian/ReferenceLine/ReferenceLineIfOverflow"},t={render:()=>e.createElement(a,{width:"100%",height:500},e.createElement(p,{data:s,margin:{top:5,right:30,left:20,bottom:5}},e.createElement(c,{strokeDasharray:"3 3"}),e.createElement(f,{dataKey:"name"}),e.createElement(l,{type:"number"}),e.createElement(d,{dataKey:"uv"}),e.createElement(h,{ifOverflow:"extendDomain",y:1700}))),play:async({canvasElement:n})=>{const{findByText:m}=v(n);w(await m("1800")).toBeInTheDocument()}},xe=["IfOverflow"];var r,o,i;t.parameters={...t.parameters,docs:{...(r=t.parameters)==null?void 0:r.docs,source:{originalSource:`{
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
}`,...(i=(o=t.parameters)==null?void 0:o.docs)==null?void 0:i.source}}};export{t as IfOverflow,xe as __namedExportsOrder,ye as default};
