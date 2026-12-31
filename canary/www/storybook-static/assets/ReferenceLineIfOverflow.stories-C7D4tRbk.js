import{R as e}from"./iframe-DTfEeFto.js";import{R as a}from"./zIndexSlice-Cg58obLu.js";import{C as p}from"./ComposedChart-C7mYLKOG.js";import{p as s}from"./Page-Cj8EiXz7.js";import{C as c}from"./CartesianGrid-CBXJTBaI.js";import{X as f}from"./XAxis-Cgg5d0C5.js";import{Y as l}from"./YAxis-C2Nmyrdm.js";import{L as d}from"./Line-BYqhErMM.js";import{R as h}from"./ReferenceLine-C3HdPdV0.js";import"./preload-helper-Dp1pzeXC.js";import"./resolveDefaultProps-DQy8XUn1.js";import"./get-DkFe6FfX.js";import"./redux-toolkit.esm-CT0s6WDP.js";import"./index-CUNUsLQT.js";import"./index-gcdgHaA2.js";import"./RechartsWrapper-DYxjjx4V.js";import"./axisSelectors-9xBTEbUf.js";import"./viewport-O-ppI94m.js";import"./PolarUtils-CTnnDHZv.js";import"./diverging-Dlnc71xB.js";import"./index-BgS77ON4.js";import"./index-Be0hkgwO.js";import"./renderedTicksSlice-DWNqa6FP.js";import"./index-BGMOGEBk.js";import"./fillDefinitions-DMeigv86.js";import"./CartesianChart-CRda_dbL.js";import"./chartDataContext-CNX-5YIi.js";import"./CategoricalChart-nQRLx7mo.js";import"./getTicks-TNNrF0sa.js";import"./Text-BbWp-Dz1.js";import"./ZIndexLayer-DxZJWm-z.js";import"./CartesianAxis-BhxLPPuz.js";import"./tags-1ets24TJ.js";import"./Layer-Bqy9erto.js";import"./Label-BE9uO_KR.js";import"./types-BlJhfur3.js";import"./zoomAnimationRegistry-CbmQW6bh.js";import"./getClassNameFromUnknown-Jg1grEQN.js";import"./once-Cymp7K-m.js";import"./Curve-BBnenkL0.js";import"./step-Cppt8peE.js";import"./path-BBMZd4YL.js";import"./useAnimationId-fW3QnV2t.js";import"./dataEntryStyles-DGL1kSzA.js";import"./ActivePoints-CSYsQAt0.js";import"./Dot-B8R0u8bv.js";import"./Symbols-JPxVz4xq.js";import"./symbol-BerARNV5.js";import"./activeStyles-BpODipD5.js";import"./ErrorBarContext-D-YfKugZ.js";import"./SetGraphicalItem-Nd5hWh7W.js";import"./useIsDotOffScreen-DBzrcjho.js";import"./ActiveShapeUtils-lWO2HS4V.js";import"./useEffectiveDataKey-CPvKL9u8.js";import"./CartesianScaleHelper-C9Oze4oB.js";const{expect:w,within:v}=__STORYBOOK_MODULE_TEST__,xe={title:"Examples/cartesian/ReferenceLine/ReferenceLineIfOverflow"},t={render:()=>e.createElement(a,{width:"100%",height:500},e.createElement(p,{data:s,margin:{top:5,right:30,left:20,bottom:5}},e.createElement(c,{strokeDasharray:"3 3"}),e.createElement(f,{dataKey:"name"}),e.createElement(l,{type:"number"}),e.createElement(d,{dataKey:"uv"}),e.createElement(h,{ifOverflow:"extendDomain",y:1700}))),play:async({canvasElement:n})=>{const{findByText:m}=v(n);w(await m("1800")).toBeInTheDocument()}},ue=["IfOverflow"];var r,o,i;t.parameters={...t.parameters,docs:{...(r=t.parameters)==null?void 0:r.docs,source:{originalSource:`{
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
