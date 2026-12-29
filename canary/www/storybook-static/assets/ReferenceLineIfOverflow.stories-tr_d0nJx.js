import{R as e}from"./iframe-BaRx6ZwK.js";import{R as a}from"./zIndexSlice-BN87_-2t.js";import{C as p}from"./ComposedChart-DonGi1Je.js";import{p as s}from"./Page-Cj8EiXz7.js";import{C as c}from"./CartesianGrid-BMtCdRvG.js";import{X as f}from"./XAxis-mI0sj2og.js";import{Y as l}from"./YAxis-ZMR7EMsE.js";import{L as d}from"./Line-A3If_sXp.js";import{R as h}from"./ReferenceLine-C1o2qIDW.js";import"./preload-helper-Dp1pzeXC.js";import"./resolveDefaultProps-qm-ezMFS.js";import"./get-DkFe6FfX.js";import"./redux-toolkit.esm-RrZdwRSy.js";import"./index-CunurLVZ.js";import"./index-BLn5Si7Y.js";import"./RechartsWrapper-D_TIVfdx.js";import"./axisSelectors-DyIylT0q.js";import"./viewport-CJ9WkdAr.js";import"./PolarUtils-CTnnDHZv.js";import"./diverging-Dlnc71xB.js";import"./index-BDZzFUFe.js";import"./index-xzMTSm_G.js";import"./renderedTicksSlice-DxvTxaw4.js";import"./index-Bfupvw30.js";import"./fillDefinitions-BzufqRlG.js";import"./CartesianChart-c-uAMO8E.js";import"./chartDataContext-DZq14Ug2.js";import"./CategoricalChart-DN5jUtqv.js";import"./getTicks-Bn41qLfT.js";import"./Text-DcEbS7pH.js";import"./ZIndexLayer-Byk6c16N.js";import"./CartesianAxis-Dlb6eFeH.js";import"./tags-1ets24TJ.js";import"./Layer-bSMHThbB.js";import"./Label-dNitBKq2.js";import"./types-BnsDMhmR.js";import"./zoomAnimationRegistry-DsOlRBPG.js";import"./getClassNameFromUnknown-Jg1grEQN.js";import"./once-Cymp7K-m.js";import"./Curve-CuBHxpnV.js";import"./step-EC3vJNue.js";import"./path-BBMZd4YL.js";import"./useAnimationId-DIS18GUB.js";import"./dataEntryStyles-BFN6GuGX.js";import"./ActivePoints-Dark_1FK.js";import"./Dot-_86Ewb5u.js";import"./Symbols-CI-Zi1gx.js";import"./symbol-pAyW8xjT.js";import"./activeStyles-DFN_lzsr.js";import"./ErrorBarContext-Cja4CLCq.js";import"./SetGraphicalItem-wfbPTRER.js";import"./useIsDotOffScreen-P8HQuxNt.js";import"./ActiveShapeUtils-BHVC7TUR.js";import"./useEffectiveDataKey-CyObeTNQ.js";import"./CartesianScaleHelper-C9Oze4oB.js";const{expect:w,within:v}=__STORYBOOK_MODULE_TEST__,xe={title:"Examples/cartesian/ReferenceLine/ReferenceLineIfOverflow"},t={render:()=>e.createElement(a,{width:"100%",height:500},e.createElement(p,{data:s,margin:{top:5,right:30,left:20,bottom:5}},e.createElement(c,{strokeDasharray:"3 3"}),e.createElement(f,{dataKey:"name"}),e.createElement(l,{type:"number"}),e.createElement(d,{dataKey:"uv"}),e.createElement(h,{ifOverflow:"extendDomain",y:1700}))),play:async({canvasElement:n})=>{const{findByText:m}=v(n);w(await m("1800")).toBeInTheDocument()}},ue=["IfOverflow"];var r,o,i;t.parameters={...t.parameters,docs:{...(r=t.parameters)==null?void 0:r.docs,source:{originalSource:`{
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
