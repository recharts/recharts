import{R as e}from"./iframe-270o8fRF.js";import{R as a}from"./zIndexSlice-8CmFnx-v.js";import{C as p}from"./ComposedChart-Kx7WYrZw.js";import{p as s}from"./Page-Cj8EiXz7.js";import{C as c}from"./CartesianGrid-Bs9uYUD6.js";import{X as f}from"./XAxis-DJFDqFXl.js";import{Y as l}from"./YAxis-C_g3Bt-s.js";import{L as d}from"./Line-CI13aGSE.js";import{R as h}from"./ReferenceLine-Ds1FGWA2.js";import"./preload-helper-Dp1pzeXC.js";import"./resolveDefaultProps-CjLv_mo_.js";import"./get-DkFe6FfX.js";import"./redux-toolkit.esm-C_Za_naH.js";import"./index-Cg4DUcLA.js";import"./index-DMBuWWFU.js";import"./RechartsWrapper-BDP0j2r9.js";import"./axisSelectors-BHb8LXr8.js";import"./polarAxisSelectors-BOeLI5I6.js";import"./PolarUtils-CTnnDHZv.js";import"./diverging-DjXyNMUD.js";import"./index-DZg1f8yJ.js";import"./index-BIWZ481s.js";import"./renderedTicksSlice-C_BJymPs.js";import"./index-EjjQEn7K.js";import"./fillDefinitions-eQ9outAy.js";import"./CartesianChart-COOEt3_X.js";import"./chartDataContext-CENL9rBJ.js";import"./CategoricalChart-BN00J4LX.js";import"./CartesianAxis-D43J3HTu.js";import"./tags-1ets24TJ.js";import"./Layer-WXMbdtW-.js";import"./Text-DPdZ8_YB.js";import"./ZIndexLayer-BgdQOZcl.js";import"./Label-DOzauIyW.js";import"./types-DLlGyLV-.js";import"./getClassNameFromUnknown-Jg1grEQN.js";import"./getRadiusAndStrokeWidthFromDot-DZ_eFgeD.js";import"./Curve-D1aCEeY5.js";import"./step-ZL33dU4W.js";import"./path-BBMZd4YL.js";import"./useAnimationId-D-_tUqe3.js";import"./dataEntryStyles-dMse4r3n.js";import"./ActivePoints-B7RhNNEd.js";import"./Dot-DpvaiEt1.js";import"./activeStyles-DczMtoVN.js";import"./Symbols-BZQVX96D.js";import"./symbol-BKW1wqsQ.js";import"./ErrorBarContext-B37ddQSZ.js";import"./SetGraphicalItem-Cjw1vAFu.js";import"./ActiveShapeUtils-iMnBXZ_G.js";import"./useEffectiveDataKey-Buclxaca.js";import"./CartesianScaleHelper-C9Oze4oB.js";const{expect:w,within:v}=__STORYBOOK_MODULE_TEST__,we={title:"Examples/cartesian/ReferenceLine/ReferenceLineIfOverflow"},t={render:()=>e.createElement(a,{width:"100%",height:500},e.createElement(p,{data:s,margin:{top:5,right:30,left:20,bottom:5}},e.createElement(c,{strokeDasharray:"3 3"}),e.createElement(f,{dataKey:"name"}),e.createElement(l,{type:"number"}),e.createElement(d,{dataKey:"uv"}),e.createElement(h,{ifOverflow:"extendDomain",y:1700}))),play:async({canvasElement:i})=>{const{findByText:m}=v(i);w(await m("1800")).toBeInTheDocument()}},ve=["IfOverflow"];var r,o,n;t.parameters={...t.parameters,docs:{...(r=t.parameters)==null?void 0:r.docs,source:{originalSource:`{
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
