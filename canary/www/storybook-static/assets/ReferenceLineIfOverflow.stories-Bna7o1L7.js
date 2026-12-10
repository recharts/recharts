import{R as e}from"./iframe-BzgKEwhb.js";import{R as a}from"./zIndexSlice-CWAGUkAq.js";import{C as p}from"./ComposedChart-Dux7szts.js";import{p as s}from"./Page-Cj8EiXz7.js";import{C as c}from"./CartesianGrid-D_XpccUb.js";import{X as f}from"./XAxis-De6FTZ2y.js";import{Y as l}from"./YAxis-DcuHJEGT.js";import{L as d}from"./Line-C4z58TYp.js";import{R as h}from"./ReferenceLine-DlnXdi4b.js";import"./preload-helper-Dp1pzeXC.js";import"./resolveDefaultProps-CE1_p5bd.js";import"./get-DkFe6FfX.js";import"./redux-toolkit.esm-D1ndK_cd.js";import"./index-C_4xm7Mp.js";import"./index-FLxcZdvu.js";import"./RechartsWrapper-DVJr0j6P.js";import"./axisSelectors-Rszag51z.js";import"./polarAxisSelectors-BHIxFa51.js";import"./PolarUtils-CTnnDHZv.js";import"./diverging-DjXyNMUD.js";import"./index-NrMlH5KJ.js";import"./index-CmderH_m.js";import"./renderedTicksSlice-CLT4b79e.js";import"./index-DVvPtIbM.js";import"./fillDefinitions-B96j-4J2.js";import"./CartesianChart-D3CuJ1n9.js";import"./chartDataContext-C8SLl799.js";import"./CategoricalChart-CSSBCepN.js";import"./CartesianAxis-BPnO_eol.js";import"./tags-1ets24TJ.js";import"./Layer-D6M9gH1C.js";import"./Text-B09C92r2.js";import"./ZIndexLayer-Cx3U76Ry.js";import"./Label-CfOV_puI.js";import"./types-zcwJZOiV.js";import"./getClassNameFromUnknown-Jg1grEQN.js";import"./getRadiusAndStrokeWidthFromDot-BBg_JKPb.js";import"./Curve-CbxZBeaH.js";import"./step-ldFD3-jw.js";import"./path-BBMZd4YL.js";import"./useAnimationId-CB2saSGJ.js";import"./dataEntryStyles-CG9I44gj.js";import"./ActivePoints-CdwPfVKk.js";import"./Dot-TtvTI-qO.js";import"./activeStyles-DENN3CJP.js";import"./Symbols-B2BEC6Na.js";import"./symbol-B0m3QoYH.js";import"./ErrorBarContext-JqEUacO_.js";import"./SetGraphicalItem--9vUxmSu.js";import"./ActiveShapeUtils-D-kmlPHy.js";import"./useEffectiveDataKey-D7pMUO0s.js";import"./CartesianScaleHelper-C9Oze4oB.js";const{expect:w,within:v}=__STORYBOOK_MODULE_TEST__,we={title:"Examples/cartesian/ReferenceLine/ReferenceLineIfOverflow"},t={render:()=>e.createElement(a,{width:"100%",height:500},e.createElement(p,{data:s,margin:{top:5,right:30,left:20,bottom:5}},e.createElement(c,{strokeDasharray:"3 3"}),e.createElement(f,{dataKey:"name"}),e.createElement(l,{type:"number"}),e.createElement(d,{dataKey:"uv"}),e.createElement(h,{ifOverflow:"extendDomain",y:1700}))),play:async({canvasElement:i})=>{const{findByText:m}=v(i);w(await m("1800")).toBeInTheDocument()}},ve=["IfOverflow"];var r,o,n;t.parameters={...t.parameters,docs:{...(r=t.parameters)==null?void 0:r.docs,source:{originalSource:`{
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
