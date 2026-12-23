import{R as e}from"./iframe-ictCHNyT.js";import{R as a}from"./zIndexSlice-DjYUX2iu.js";import{C as p}from"./ComposedChart-heQios23.js";import{p as s}from"./Page-Cj8EiXz7.js";import{C as c}from"./CartesianGrid-CEHbOnxC.js";import{X as f}from"./XAxis-DQOIvRSX.js";import{Y as l}from"./YAxis-C9bzC0o9.js";import{L as d}from"./Line-CY91JQ9k.js";import{R as h}from"./ReferenceLine-C36AvKGi.js";import"./preload-helper-Dp1pzeXC.js";import"./resolveDefaultProps-CiASaG_G.js";import"./get-DkFe6FfX.js";import"./redux-toolkit.esm-BGOzl3iC.js";import"./index-DPK2Svme.js";import"./index-E0gFRcaH.js";import"./RechartsWrapper-VRA9jgHl.js";import"./axisSelectors-KIYJiDBK.js";import"./polarAxisSelectors-CXjsaT0h.js";import"./PolarUtils-CTnnDHZv.js";import"./diverging-DjXyNMUD.js";import"./index-CAyFqS-w.js";import"./index-6l9UZB18.js";import"./renderedTicksSlice-1K0sGoCN.js";import"./index-Bq3d8nIh.js";import"./fillDefinitions-BAel5jiD.js";import"./CartesianChart-CdLpSKnH.js";import"./chartDataContext-5bjR7VoJ.js";import"./CategoricalChart-BRSVDJll.js";import"./CartesianAxis-D8kND-Zu.js";import"./tags-1ets24TJ.js";import"./Layer-BLL7Rb2N.js";import"./Text-BoA2heJz.js";import"./ZIndexLayer-7R_G3qA3.js";import"./Label-FKm0yEkx.js";import"./types-DYHgoH3P.js";import"./getClassNameFromUnknown-Jg1grEQN.js";import"./useIsDotOffScreen-BL7Bk2Wg.js";import"./dataEntryStyles-DV46PUOK.js";import"./Curve-CT5s5DIm.js";import"./step-icVLEgcf.js";import"./path-BBMZd4YL.js";import"./useAnimationId-QmEGd9NW.js";import"./ActivePoints-C5BlsxIt.js";import"./Dot-BH5UnWZD.js";import"./Symbols-DZE2Zsex.js";import"./symbol-DM-dVgOs.js";import"./activeStyles-Bw51hVMV.js";import"./ErrorBarContext-IKgsXnDv.js";import"./SetGraphicalItem-2i9Bnl__.js";import"./ActiveShapeUtils-DoSE4D0M.js";import"./useEffectiveDataKey-Qoctu4jF.js";import"./CartesianScaleHelper-C9Oze4oB.js";const{expect:w,within:v}=__STORYBOOK_MODULE_TEST__,we={title:"Examples/cartesian/ReferenceLine/ReferenceLineIfOverflow"},t={render:()=>e.createElement(a,{width:"100%",height:500},e.createElement(p,{data:s,margin:{top:5,right:30,left:20,bottom:5}},e.createElement(c,{strokeDasharray:"3 3"}),e.createElement(f,{dataKey:"name"}),e.createElement(l,{type:"number"}),e.createElement(d,{dataKey:"uv"}),e.createElement(h,{ifOverflow:"extendDomain",y:1700}))),play:async({canvasElement:i})=>{const{findByText:m}=v(i);w(await m("1800")).toBeInTheDocument()}},ve=["IfOverflow"];var r,o,n;t.parameters={...t.parameters,docs:{...(r=t.parameters)==null?void 0:r.docs,source:{originalSource:`{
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
