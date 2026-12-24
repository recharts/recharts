import{R as e}from"./iframe-Dg6jDXan.js";import{R as a}from"./zIndexSlice-Dchy3LlO.js";import{C as p}from"./ComposedChart-5edGhAdA.js";import{p as s}from"./Page-Cj8EiXz7.js";import{C as c}from"./CartesianGrid-DsbK8wi-.js";import{X as f}from"./XAxis-BYByEN5e.js";import{Y as l}from"./YAxis-SnvbA67J.js";import{L as d}from"./Line-BxKBEYqB.js";import{R as h}from"./ReferenceLine-BfitlfOA.js";import"./preload-helper-Dp1pzeXC.js";import"./resolveDefaultProps-DiBhyvLh.js";import"./get-DkFe6FfX.js";import"./redux-toolkit.esm-DKp3XMt9.js";import"./index-DZWARcSp.js";import"./index-OLu_TeLb.js";import"./RechartsWrapper-DBcuN6nl.js";import"./axisSelectors-BoTG70FL.js";import"./polarAxisSelectors-DMTMVoww.js";import"./PolarUtils-CTnnDHZv.js";import"./diverging-DjXyNMUD.js";import"./index-CAlrI6WW.js";import"./index-CD-pxFnu.js";import"./renderedTicksSlice-u332FGgp.js";import"./index-Dl_II9Pm.js";import"./fillDefinitions-CH4CeHni.js";import"./CartesianChart-CYefhguQ.js";import"./chartDataContext-aa6uI1_V.js";import"./CategoricalChart-yCReE4hO.js";import"./CartesianAxis-C8RtgaQ8.js";import"./tags-1ets24TJ.js";import"./Layer-DkD5RcYD.js";import"./Text-X9fIhw2k.js";import"./ZIndexLayer-Cpxiyw6s.js";import"./Label-B4XoEwHh.js";import"./types-DTtZ5WE9.js";import"./getClassNameFromUnknown-Jg1grEQN.js";import"./useIsDotOffScreen-BjhDGMx0.js";import"./dataEntryStyles-CBGrhyqd.js";import"./Curve-Duya9hoE.js";import"./step-0wkHnQ4d.js";import"./path-BBMZd4YL.js";import"./useAnimationId-Bu5tOqxC.js";import"./ActivePoints-CzfwFvyo.js";import"./Dot-D0nneInK.js";import"./Symbols-CiBlb15K.js";import"./symbol-DWtr7AzD.js";import"./activeStyles-Dh_ghKCD.js";import"./ErrorBarContext-CskYbIRi.js";import"./SetGraphicalItem-DcUchZJp.js";import"./ActiveShapeUtils-GRDhgbrG.js";import"./useEffectiveDataKey-Gh39NDoc.js";import"./CartesianScaleHelper-C9Oze4oB.js";const{expect:w,within:v}=__STORYBOOK_MODULE_TEST__,we={title:"Examples/cartesian/ReferenceLine/ReferenceLineIfOverflow"},t={render:()=>e.createElement(a,{width:"100%",height:500},e.createElement(p,{data:s,margin:{top:5,right:30,left:20,bottom:5}},e.createElement(c,{strokeDasharray:"3 3"}),e.createElement(f,{dataKey:"name"}),e.createElement(l,{type:"number"}),e.createElement(d,{dataKey:"uv"}),e.createElement(h,{ifOverflow:"extendDomain",y:1700}))),play:async({canvasElement:i})=>{const{findByText:m}=v(i);w(await m("1800")).toBeInTheDocument()}},ve=["IfOverflow"];var r,o,n;t.parameters={...t.parameters,docs:{...(r=t.parameters)==null?void 0:r.docs,source:{originalSource:`{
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
