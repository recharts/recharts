import{R as e}from"./iframe-C7OksGVC.js";import{R as a}from"./zIndexSlice-CiL0sSmV.js";import{C as p}from"./ComposedChart-Dh3PEaL8.js";import{p as s}from"./Page-Cj8EiXz7.js";import{C as c}from"./CartesianGrid-C3Gpr9QX.js";import{X as f}from"./XAxis-DbDPnEeV.js";import{Y as l}from"./YAxis-BaZJYgV1.js";import{L as d}from"./Line-BlFBsPlh.js";import{R as h}from"./ReferenceLine-C-niYPAI.js";import"./preload-helper-Dp1pzeXC.js";import"./resolveDefaultProps-CXkZUbLH.js";import"./get-DkFe6FfX.js";import"./redux-toolkit.esm-B07V3gAV.js";import"./index-RlnYUDMJ.js";import"./index-A1YsO_AI.js";import"./RechartsWrapper-F3Ay88qj.js";import"./axisSelectors-Cg_M-QDm.js";import"./polarAxisSelectors-9ecwrGTV.js";import"./PolarUtils-CTnnDHZv.js";import"./diverging-DjXyNMUD.js";import"./index-D-PAThIN.js";import"./index-Bd6pWoWy.js";import"./renderedTicksSlice-Cfv_RqJd.js";import"./index-CKJVaGKM.js";import"./fillDefinitions-Bz_5fqfQ.js";import"./CartesianChart-8MxDWDzk.js";import"./chartDataContext-CcfvLoA1.js";import"./CategoricalChart-CYF0DSwS.js";import"./CartesianAxis-xzZr3Oug.js";import"./tags-1ets24TJ.js";import"./Layer-CYAIr57f.js";import"./Text-BDYnsBmv.js";import"./ZIndexLayer-Ci1i8Z75.js";import"./Label-CCs-Gsvr.js";import"./types-BVDByU0-.js";import"./getClassNameFromUnknown-Jg1grEQN.js";import"./getRadiusAndStrokeWidthFromDot-BzhGp7AM.js";import"./Curve-R6XxYHcy.js";import"./step-BCTc_6uh.js";import"./path-BBMZd4YL.js";import"./useAnimationId-sdtlKdnD.js";import"./dataEntryStyles-D3tRXXI2.js";import"./ActivePoints-BDspAW0V.js";import"./Dot-NKJpqPVc.js";import"./activeStyles-DGz2MfSk.js";import"./Symbols-BgggDR45.js";import"./symbol-XGrI5WXs.js";import"./ErrorBarContext-D0HGObyK.js";import"./SetGraphicalItem-B-3xM5bo.js";import"./ActiveShapeUtils-CYCA7Czk.js";import"./useEffectiveDataKey-BdM8sPjI.js";import"./CartesianScaleHelper-C9Oze4oB.js";const{expect:w,within:v}=__STORYBOOK_MODULE_TEST__,we={title:"Examples/cartesian/ReferenceLine/ReferenceLineIfOverflow"},t={render:()=>e.createElement(a,{width:"100%",height:500},e.createElement(p,{data:s,margin:{top:5,right:30,left:20,bottom:5}},e.createElement(c,{strokeDasharray:"3 3"}),e.createElement(f,{dataKey:"name"}),e.createElement(l,{type:"number"}),e.createElement(d,{dataKey:"uv"}),e.createElement(h,{ifOverflow:"extendDomain",y:1700}))),play:async({canvasElement:i})=>{const{findByText:m}=v(i);w(await m("1800")).toBeInTheDocument()}},ve=["IfOverflow"];var r,o,n;t.parameters={...t.parameters,docs:{...(r=t.parameters)==null?void 0:r.docs,source:{originalSource:`{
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
