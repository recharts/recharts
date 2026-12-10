import{R as e}from"./iframe-ldjPnwNq.js";import{R as a}from"./zIndexSlice-CWQVzUn_.js";import{C as p}from"./ComposedChart-Dx5BLwMM.js";import{p as s}from"./Page-Cj8EiXz7.js";import{C as c}from"./CartesianGrid-BPpO0qE_.js";import{X as f}from"./XAxis-CCF_5ISb.js";import{Y as l}from"./YAxis-v_ILPV-j.js";import{L as d}from"./Line-DMBiomki.js";import{R as h}from"./ReferenceLine-D7asZkV-.js";import"./preload-helper-Dp1pzeXC.js";import"./resolveDefaultProps-DW9HruWU.js";import"./get-DkFe6FfX.js";import"./redux-toolkit.esm-DtO8tgaf.js";import"./index-Dh90MEeP.js";import"./index-CnU6H8kL.js";import"./RechartsWrapper-Ba7cQe77.js";import"./axisSelectors-CFI8MmCU.js";import"./polarAxisSelectors-i1qbfnA6.js";import"./PolarUtils-CTnnDHZv.js";import"./diverging-DjXyNMUD.js";import"./index-CxtBWinF.js";import"./index-wfjthjH1.js";import"./renderedTicksSlice-BSRKYl-a.js";import"./index-CBfr3y_q.js";import"./fillDefinitions-Dc0Kj2qs.js";import"./CartesianChart-C7vC4TdO.js";import"./chartDataContext-qoYZSvFz.js";import"./CategoricalChart-BvxC1sVT.js";import"./CartesianAxis-BWC08kmg.js";import"./tags-1ets24TJ.js";import"./Layer-QFGgiNib.js";import"./Text-nxFVkRxN.js";import"./ZIndexLayer-BeBUciP3.js";import"./Label-D8LhKZx9.js";import"./types-BUFIA0AC.js";import"./getClassNameFromUnknown-Jg1grEQN.js";import"./getRadiusAndStrokeWidthFromDot-K_SjO8Yk.js";import"./Curve-CgmxUmQT.js";import"./step-C7IFWB76.js";import"./path-BBMZd4YL.js";import"./useAnimationId-DYwXXcKC.js";import"./dataEntryStyles-c-ww71Vp.js";import"./ActivePoints-DGhu5a-3.js";import"./Dot-j4MArDmQ.js";import"./activeStyles-DbcIcb2v.js";import"./Symbols--cqTL8Yj.js";import"./symbol-CW74eO6a.js";import"./ErrorBarContext-NpFihdG5.js";import"./SetGraphicalItem-DhMgD5cS.js";import"./ActiveShapeUtils--FEi1-7u.js";import"./useEffectiveDataKey-CVhXjqrT.js";import"./CartesianScaleHelper-C9Oze4oB.js";const{expect:w,within:v}=__STORYBOOK_MODULE_TEST__,we={title:"Examples/cartesian/ReferenceLine/ReferenceLineIfOverflow"},t={render:()=>e.createElement(a,{width:"100%",height:500},e.createElement(p,{data:s,margin:{top:5,right:30,left:20,bottom:5}},e.createElement(c,{strokeDasharray:"3 3"}),e.createElement(f,{dataKey:"name"}),e.createElement(l,{type:"number"}),e.createElement(d,{dataKey:"uv"}),e.createElement(h,{ifOverflow:"extendDomain",y:1700}))),play:async({canvasElement:i})=>{const{findByText:m}=v(i);w(await m("1800")).toBeInTheDocument()}},ve=["IfOverflow"];var r,o,n;t.parameters={...t.parameters,docs:{...(r=t.parameters)==null?void 0:r.docs,source:{originalSource:`{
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
