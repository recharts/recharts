import{R as e}from"./iframe-z-N5FoTh.js";import{R as a}from"./zIndexSlice-C01ufXbS.js";import{C as p}from"./ComposedChart-dUjbhBHE.js";import{p as s}from"./Page-Cj8EiXz7.js";import{C as c}from"./CartesianGrid-DBzugypR.js";import{X as f}from"./XAxis-Cq2fogIG.js";import{Y as l}from"./YAxis-DIyuiFSD.js";import{L as d}from"./Line-B0uOfhsk.js";import{R as h}from"./ReferenceLine-DMSsNdHk.js";import"./preload-helper-Dp1pzeXC.js";import"./resolveDefaultProps-Cxar2PrJ.js";import"./get-DkFe6FfX.js";import"./redux-toolkit.esm-C2bbwy96.js";import"./index-uluSU5qz.js";import"./index-xznGYiZW.js";import"./RechartsWrapper-BMOsw3sA.js";import"./axisSelectors-Bcy7yY99.js";import"./viewport-CJxG_eJ2.js";import"./PolarUtils-CTnnDHZv.js";import"./diverging-Dlnc71xB.js";import"./index-D7S2SSTY.js";import"./index-daAmCX3d.js";import"./renderedTicksSlice-Db6KQLyb.js";import"./index-MlA4Cygu.js";import"./fillDefinitions-lvOx3vCk.js";import"./CartesianChart-rDCX1P23.js";import"./chartDataContext-DijUh24x.js";import"./CategoricalChart-iXtuf1N1.js";import"./getTicks-Cl8N3B9a.js";import"./Text-QVoGuFaE.js";import"./ZIndexLayer-BO0QbjDj.js";import"./CartesianAxis-D9PeAp4D.js";import"./tags-1ets24TJ.js";import"./Layer-CIpNfUEi.js";import"./Label-D0imgaHU.js";import"./types-Cj_bNAEi.js";import"./zoomAnimationRegistry-BOsEYKF_.js";import"./getClassNameFromUnknown-Jg1grEQN.js";import"./once-Cymp7K-m.js";import"./Curve-CsUGq8km.js";import"./step-COIDW1W6.js";import"./path-BBMZd4YL.js";import"./useAnimationId-C5dYQlM4.js";import"./dataEntryStyles-BzgRpWJx.js";import"./ActivePoints-cNW3_IiF.js";import"./Dot-DQTzBgg2.js";import"./Symbols-BLfSDU5U.js";import"./symbol-CFBz9_fI.js";import"./activeStyles-B6VM__F-.js";import"./ErrorBarContext-DysfarXS.js";import"./SetGraphicalItem-DlkcxE41.js";import"./useIsDotOffScreen-CdUbKNc-.js";import"./ActiveShapeUtils-DMrd_lC8.js";import"./useEffectiveDataKey-XdPiB0hJ.js";import"./CartesianScaleHelper-C9Oze4oB.js";const{expect:w,within:v}=__STORYBOOK_MODULE_TEST__,xe={title:"Examples/cartesian/ReferenceLine/ReferenceLineIfOverflow"},t={render:()=>e.createElement(a,{width:"100%",height:500},e.createElement(p,{data:s,margin:{top:5,right:30,left:20,bottom:5}},e.createElement(c,{strokeDasharray:"3 3"}),e.createElement(f,{dataKey:"name"}),e.createElement(l,{type:"number"}),e.createElement(d,{dataKey:"uv"}),e.createElement(h,{ifOverflow:"extendDomain",y:1700}))),play:async({canvasElement:n})=>{const{findByText:m}=v(n);w(await m("1800")).toBeInTheDocument()}},ue=["IfOverflow"];var r,o,i;t.parameters={...t.parameters,docs:{...(r=t.parameters)==null?void 0:r.docs,source:{originalSource:`{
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
