import{R as e}from"./iframe-DJbhjPvq.js";import{R as a}from"./zIndexSlice-CFrAguTh.js";import{C as p}from"./ComposedChart-CEAglfPK.js";import{p as s}from"./Page-Cj8EiXz7.js";import{C as c}from"./CartesianGrid-Dyn3DK92.js";import{X as f}from"./XAxis-CxRo1I_2.js";import{Y as l}from"./YAxis-Cw9xebq3.js";import{L as d}from"./Line-HZx4xG67.js";import{R as h}from"./ReferenceLine-DWyhwEpY.js";import"./preload-helper-Dp1pzeXC.js";import"./resolveDefaultProps-DcZ_95qM.js";import"./get-DkFe6FfX.js";import"./redux-toolkit.esm-DUNsbCnr.js";import"./index-DgBQ0NU4.js";import"./index-D5Sk5MgU.js";import"./RechartsWrapper-D1x_j8ZY.js";import"./axisSelectors-OQZrqNTN.js";import"./viewport-By60vb6z.js";import"./PolarUtils-CTnnDHZv.js";import"./diverging-Dlnc71xB.js";import"./index-CKNFr0BT.js";import"./index-BT3NaH8h.js";import"./renderedTicksSlice-C_au7PX5.js";import"./index-DJtEKyra.js";import"./fillDefinitions-mQtGZLpx.js";import"./CartesianChart-Cb5HN5F4.js";import"./chartDataContext-KTjdwb23.js";import"./CategoricalChart-Bs2cAgtr.js";import"./getTicks-Cl0ZJQZo.js";import"./Text-Gf2dcKTK.js";import"./ZIndexLayer-0mnm_idR.js";import"./CartesianAxis-B3nENN_s.js";import"./tags-1ets24TJ.js";import"./Layer-DAZ7KzAZ.js";import"./Label-DEqc5ZgL.js";import"./types-beW9__6A.js";import"./zoomAnimationRegistry-BcWHfz9H.js";import"./getClassNameFromUnknown-Jg1grEQN.js";import"./once-Cymp7K-m.js";import"./Curve-DACTxFJZ.js";import"./step-CofvfgXS.js";import"./path-BBMZd4YL.js";import"./useAnimationId-uaNdQCag.js";import"./dataEntryStyles-BQkbalEF.js";import"./ActivePoints-Byy0apiy.js";import"./Dot-BoJbWOdN.js";import"./Symbols-r4t_PFjo.js";import"./symbol-DglkOnBc.js";import"./activeStyles-BtohoqKr.js";import"./ErrorBarContext-CaWe7WO7.js";import"./SetGraphicalItem-DRQgmBm7.js";import"./useIsDotOffScreen-CcITsn56.js";import"./ActiveShapeUtils-D2ND4Wq8.js";import"./useEffectiveDataKey-CMJJ0yUW.js";import"./CartesianScaleHelper-C9Oze4oB.js";const{expect:w,within:v}=__STORYBOOK_MODULE_TEST__,xe={title:"Examples/cartesian/ReferenceLine/ReferenceLineIfOverflow"},t={render:()=>e.createElement(a,{width:"100%",height:500},e.createElement(p,{data:s,margin:{top:5,right:30,left:20,bottom:5}},e.createElement(c,{strokeDasharray:"3 3"}),e.createElement(f,{dataKey:"name"}),e.createElement(l,{type:"number"}),e.createElement(d,{dataKey:"uv"}),e.createElement(h,{ifOverflow:"extendDomain",y:1700}))),play:async({canvasElement:n})=>{const{findByText:m}=v(n);w(await m("1800")).toBeInTheDocument()}},ue=["IfOverflow"];var r,o,i;t.parameters={...t.parameters,docs:{...(r=t.parameters)==null?void 0:r.docs,source:{originalSource:`{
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
}`,...(i=(o=t.parameters)==null?void 0:o.docs)==null?void 0:i.source}}};export{t as IfOverflow,ue as __namedExportsOrder,xe as default};
