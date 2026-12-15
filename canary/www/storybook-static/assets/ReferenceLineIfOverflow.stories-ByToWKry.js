import{R as e}from"./iframe-ClX35Nu5.js";import{R as a}from"./zIndexSlice-CUJE7nsN.js";import{C as p}from"./ComposedChart-_8_SzoJe.js";import{p as s}from"./Page-Cj8EiXz7.js";import{C as c}from"./CartesianGrid-CPKcKVKJ.js";import{X as f}from"./XAxis-BKoI_e0d.js";import{Y as l}from"./YAxis-DK6anhk5.js";import{L as d}from"./Line-C8S3qjU-.js";import{R as h}from"./ReferenceLine-Bnenx6Lz.js";import"./preload-helper-Dp1pzeXC.js";import"./resolveDefaultProps-DlwifkcA.js";import"./get-DkFe6FfX.js";import"./redux-toolkit.esm-CacGhokq.js";import"./index-BeswcyzT.js";import"./index-Ds1Dnrj7.js";import"./RechartsWrapper-C_f3Af8f.js";import"./axisSelectors-BlwzMN7F.js";import"./polarAxisSelectors-DZeHLFMu.js";import"./PolarUtils-CTnnDHZv.js";import"./diverging-DjXyNMUD.js";import"./index-CdQuslZb.js";import"./index-iN5nJ9rG.js";import"./renderedTicksSlice-CrZcw6wH.js";import"./index-rQt431HZ.js";import"./fillDefinitions-CvjMGEQC.js";import"./CartesianChart-DbeFDeVg.js";import"./chartDataContext-B-_r-Vbc.js";import"./CategoricalChart-DbLeSSUK.js";import"./CartesianAxis-DeejLAoV.js";import"./tags-1ets24TJ.js";import"./Layer-C6C8hmBo.js";import"./Text-DxwfobxP.js";import"./ZIndexLayer-BIpvPnBj.js";import"./Label-DW3k57zF.js";import"./types-Tc-MF5n4.js";import"./getClassNameFromUnknown-Jg1grEQN.js";import"./getRadiusAndStrokeWidthFromDot-vcX5aPQu.js";import"./Curve-DEilwZCE.js";import"./step-DM5cAVeL.js";import"./path-BBMZd4YL.js";import"./useAnimationId-pU69YRhs.js";import"./dataEntryStyles-CqNdPkrd.js";import"./ActivePoints-W8wkme-8.js";import"./Dot-Bj3iD8-d.js";import"./activeStyles-CImhq_E_.js";import"./Symbols-BSfMVZMt.js";import"./symbol-tmM5dlMv.js";import"./ErrorBarContext-DjGroCCy.js";import"./SetGraphicalItem-DJLPo_qJ.js";import"./ActiveShapeUtils-DYUQDpCg.js";import"./useEffectiveDataKey-CArB_Ujp.js";import"./CartesianScaleHelper-C9Oze4oB.js";const{expect:w,within:v}=__STORYBOOK_MODULE_TEST__,we={title:"Examples/cartesian/ReferenceLine/ReferenceLineIfOverflow"},t={render:()=>e.createElement(a,{width:"100%",height:500},e.createElement(p,{data:s,margin:{top:5,right:30,left:20,bottom:5}},e.createElement(c,{strokeDasharray:"3 3"}),e.createElement(f,{dataKey:"name"}),e.createElement(l,{type:"number"}),e.createElement(d,{dataKey:"uv"}),e.createElement(h,{ifOverflow:"extendDomain",y:1700}))),play:async({canvasElement:i})=>{const{findByText:m}=v(i);w(await m("1800")).toBeInTheDocument()}},ve=["IfOverflow"];var r,o,n;t.parameters={...t.parameters,docs:{...(r=t.parameters)==null?void 0:r.docs,source:{originalSource:`{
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
