import{R as e}from"./iframe-D_UA44Z2.js";import{R as a}from"./zIndexSlice-DoSFAE0d.js";import{C as p}from"./ComposedChart-B0wSXRgi.js";import{p as s}from"./Page-Cj8EiXz7.js";import{C as c}from"./CartesianGrid-BDsAiMb4.js";import{X as f}from"./XAxis-Dg8S25q3.js";import{Y as l}from"./YAxis-DjjW8s4k.js";import{L as d}from"./Line-DcgfGDtZ.js";import{R as h}from"./ReferenceLine-CDbf9Qqq.js";import"./preload-helper-Dp1pzeXC.js";import"./resolveDefaultProps-CLhmCv1Y.js";import"./get-DkFe6FfX.js";import"./redux-toolkit.esm-CeCSWYzl.js";import"./index-ByT82Mrl.js";import"./index-D2ehUiTp.js";import"./RechartsWrapper-Bja_bOSm.js";import"./axisSelectors-DTNVJueF.js";import"./polarAxisSelectors-1RieWhVB.js";import"./PolarUtils-CTnnDHZv.js";import"./diverging-DjXyNMUD.js";import"./index-Cl87krNN.js";import"./index-DeXrKu_J.js";import"./renderedTicksSlice-C-uSUFlz.js";import"./index-xE9BX1bT.js";import"./fillDefinitions-ByJMsADx.js";import"./CartesianChart-xK7sWv1b.js";import"./chartDataContext-CaS1VbVn.js";import"./CategoricalChart-CAioWxUE.js";import"./CartesianAxis-DNUlN8Sy.js";import"./tags-1ets24TJ.js";import"./Layer-Djbc_qRc.js";import"./Text-Boim-d--.js";import"./ZIndexLayer-Cs0U52je.js";import"./Label-CTVwOPyt.js";import"./types-B_1pufCo.js";import"./getClassNameFromUnknown-Jg1grEQN.js";import"./useIsDotOffScreen-ByRS6iVD.js";import"./dataEntryStyles-Bzb-q3SF.js";import"./Curve-BouWf1xl.js";import"./step-BjHa7gCY.js";import"./path-BBMZd4YL.js";import"./useAnimationId-BfpDi-C-.js";import"./ActivePoints-f_qYNmqD.js";import"./Dot-EdsNWkAG.js";import"./Symbols-DZdOPuyF.js";import"./symbol-BNUGaA7i.js";import"./activeStyles-CrB5oCJ3.js";import"./ErrorBarContext-BZaYP9w4.js";import"./SetGraphicalItem-BgiTUnlM.js";import"./ActiveShapeUtils-irXaKbqx.js";import"./useEffectiveDataKey-CsbQoN04.js";import"./CartesianScaleHelper-C9Oze4oB.js";const{expect:w,within:v}=__STORYBOOK_MODULE_TEST__,we={title:"Examples/cartesian/ReferenceLine/ReferenceLineIfOverflow"},t={render:()=>e.createElement(a,{width:"100%",height:500},e.createElement(p,{data:s,margin:{top:5,right:30,left:20,bottom:5}},e.createElement(c,{strokeDasharray:"3 3"}),e.createElement(f,{dataKey:"name"}),e.createElement(l,{type:"number"}),e.createElement(d,{dataKey:"uv"}),e.createElement(h,{ifOverflow:"extendDomain",y:1700}))),play:async({canvasElement:i})=>{const{findByText:m}=v(i);w(await m("1800")).toBeInTheDocument()}},ve=["IfOverflow"];var r,o,n;t.parameters={...t.parameters,docs:{...(r=t.parameters)==null?void 0:r.docs,source:{originalSource:`{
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
