import{R as e}from"./iframe-DviogMKB.js";import{R as a}from"./zIndexSlice-CIQJZycG.js";import{C as p}from"./ComposedChart-CWJLix_O.js";import{p as s}from"./Page-Cj8EiXz7.js";import{C as c}from"./CartesianGrid-CYnIwgXG.js";import{X as f}from"./XAxis-CyqMskJ2.js";import{Y as l}from"./YAxis-tD2IcDN6.js";import{L as d}from"./Line-jI9xfCM3.js";import{R as h}from"./ReferenceLine-BSqsUFWx.js";import"./preload-helper-Dp1pzeXC.js";import"./resolveDefaultProps-BRcSfUcr.js";import"./get-DkFe6FfX.js";import"./redux-toolkit.esm-IfQmV3ys.js";import"./index-B7dkNW4a.js";import"./index-Cng6wJLI.js";import"./RechartsWrapper-CZC8uJbT.js";import"./axisSelectors-DUPglXWe.js";import"./polarAxisSelectors-Crytrz71.js";import"./PolarUtils-CTnnDHZv.js";import"./diverging-Dlnc71xB.js";import"./index-DUNSEfKz.js";import"./index-Du-miC6E.js";import"./renderedTicksSlice-CppX5BDg.js";import"./index-B3AWg-XH.js";import"./fillDefinitions-CviWQqjX.js";import"./CartesianChart-B0OOKbgd.js";import"./chartDataContext-LrpNzvr0.js";import"./CategoricalChart-CIZZj6vw.js";import"./CartesianAxis-BYIFZmGs.js";import"./tags-1ets24TJ.js";import"./Layer-Uwi-NTLv.js";import"./Text-BEYxoemc.js";import"./ZIndexLayer-DlYBvHZG.js";import"./Label-FBpnB7C9.js";import"./types-s-_U5DNB.js";import"./getClassNameFromUnknown-Jg1grEQN.js";import"./once-Cymp7K-m.js";import"./Curve-DOZg8ibW.js";import"./step-IrKvWmt1.js";import"./path-BBMZd4YL.js";import"./zoomAnimationRegistry-BcCJqMm-.js";import"./useAnimationId-ZCVQOrEA.js";import"./dataEntryStyles-Dt_oDx4q.js";import"./ActivePoints-BPRR9hb0.js";import"./Dot-BjdQ2oVt.js";import"./Symbols-DNO41DWz.js";import"./symbol-q5dOZH7Y.js";import"./activeStyles-C1Vtsj1f.js";import"./ErrorBarContext-CUXSQ41n.js";import"./SetGraphicalItem-D-xcRoO3.js";import"./useIsDotOffScreen-I3sCURGg.js";import"./ActiveShapeUtils-B4ns1LoB.js";import"./useEffectiveDataKey-cBmIT6dV.js";import"./CartesianScaleHelper-C9Oze4oB.js";const{expect:w,within:v}=__STORYBOOK_MODULE_TEST__,ye={title:"Examples/cartesian/ReferenceLine/ReferenceLineIfOverflow"},t={render:()=>e.createElement(a,{width:"100%",height:500},e.createElement(p,{data:s,margin:{top:5,right:30,left:20,bottom:5}},e.createElement(c,{strokeDasharray:"3 3"}),e.createElement(f,{dataKey:"name"}),e.createElement(l,{type:"number"}),e.createElement(d,{dataKey:"uv"}),e.createElement(h,{ifOverflow:"extendDomain",y:1700}))),play:async({canvasElement:n})=>{const{findByText:m}=v(n);w(await m("1800")).toBeInTheDocument()}},xe=["IfOverflow"];var r,o,i;t.parameters={...t.parameters,docs:{...(r=t.parameters)==null?void 0:r.docs,source:{originalSource:`{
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
