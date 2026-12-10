import{R as e}from"./iframe-CRcOPndz.js";import{R as a}from"./zIndexSlice-E-NBtWRb.js";import{C as p}from"./ComposedChart-Bh1tKAZP.js";import{p as s}from"./Page-Cj8EiXz7.js";import{C as c}from"./CartesianGrid-sc8xfypt.js";import{X as f}from"./XAxis-BZ8YWTvn.js";import{Y as l}from"./YAxis-CF8LERvk.js";import{L as d}from"./Line-4Kq5tcwt.js";import{R as h}from"./ReferenceLine-CTbPmFJT.js";import"./preload-helper-Dp1pzeXC.js";import"./resolveDefaultProps-CiALNuAM.js";import"./get-DkFe6FfX.js";import"./redux-toolkit.esm-Cz8fGDm0.js";import"./index-ynIGpIVr.js";import"./index-B6Is_bap.js";import"./RechartsWrapper-Cs9HoAt_.js";import"./axisSelectors-Cdumai8d.js";import"./polarAxisSelectors-Ds_-SnIZ.js";import"./PolarUtils-CTnnDHZv.js";import"./diverging-DjXyNMUD.js";import"./index-DVicNxsl.js";import"./index-D6JbMjpb.js";import"./renderedTicksSlice-ClxUjj1q.js";import"./index-DckI20Gt.js";import"./fillDefinitions-BoOg7abR.js";import"./CartesianChart-BU9PZ8gK.js";import"./chartDataContext-CkgdWxLy.js";import"./CategoricalChart-CqCoIvYa.js";import"./CartesianAxis-C2WTVWDc.js";import"./tags-1ets24TJ.js";import"./Layer-z1eH24_r.js";import"./Text-CI_IsRtu.js";import"./ZIndexLayer-DzHyeAlv.js";import"./Label-Bgob1Obc.js";import"./types-DFkFDlHZ.js";import"./getClassNameFromUnknown-Jg1grEQN.js";import"./getRadiusAndStrokeWidthFromDot-DQ0xMcUd.js";import"./Curve-BibLWTYT.js";import"./step-CVD9dObu.js";import"./path-BBMZd4YL.js";import"./useAnimationId-mJKbDU_l.js";import"./dataEntryStyles-CL-kIqqf.js";import"./ActivePoints-B7YpUsQW.js";import"./Dot-Dxb7HHde.js";import"./activeStyles-DTcfMcOX.js";import"./Symbols-BXENQ6zr.js";import"./symbol-DY4ENszU.js";import"./ErrorBarContext-BcJ-oHVN.js";import"./SetGraphicalItem-BGNdcXkB.js";import"./ActiveShapeUtils-uwWTF8k5.js";import"./useEffectiveDataKey-YfX4cK1J.js";import"./CartesianScaleHelper-C9Oze4oB.js";const{expect:w,within:v}=__STORYBOOK_MODULE_TEST__,we={title:"Examples/cartesian/ReferenceLine/ReferenceLineIfOverflow"},t={render:()=>e.createElement(a,{width:"100%",height:500},e.createElement(p,{data:s,margin:{top:5,right:30,left:20,bottom:5}},e.createElement(c,{strokeDasharray:"3 3"}),e.createElement(f,{dataKey:"name"}),e.createElement(l,{type:"number"}),e.createElement(d,{dataKey:"uv"}),e.createElement(h,{ifOverflow:"extendDomain",y:1700}))),play:async({canvasElement:i})=>{const{findByText:m}=v(i);w(await m("1800")).toBeInTheDocument()}},ve=["IfOverflow"];var r,o,n;t.parameters={...t.parameters,docs:{...(r=t.parameters)==null?void 0:r.docs,source:{originalSource:`{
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
