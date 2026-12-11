import{R as e}from"./iframe-uwDW6NoI.js";import{R as a}from"./zIndexSlice-DoAMPkgv.js";import{C as p}from"./ComposedChart-nEJLS21v.js";import{p as s}from"./Page-Cj8EiXz7.js";import{C as c}from"./CartesianGrid-BgUypfju.js";import{X as f}from"./XAxis-nnzbLD9S.js";import{Y as l}from"./YAxis-C6rNEHkp.js";import{L as d}from"./Line-DIasQ4JH.js";import{R as h}from"./ReferenceLine-BuWrn8DR.js";import"./preload-helper-Dp1pzeXC.js";import"./resolveDefaultProps-ulGqHn6N.js";import"./get-DkFe6FfX.js";import"./redux-toolkit.esm-k-1BBv53.js";import"./index-No_Qmxcw.js";import"./index-BW1VW1HC.js";import"./RechartsWrapper-BbgbFK98.js";import"./axisSelectors-CU7xrWSf.js";import"./polarAxisSelectors-Cc5TwOFZ.js";import"./PolarUtils-CTnnDHZv.js";import"./diverging-DjXyNMUD.js";import"./index-BYiNC_lx.js";import"./index-BR6sEV9u.js";import"./renderedTicksSlice-Bygg8jKB.js";import"./index-vM6wvTgt.js";import"./fillDefinitions-Bp1tktpD.js";import"./CartesianChart-CDpKUAYw.js";import"./chartDataContext-BJavY9tC.js";import"./CategoricalChart-BiIeYl5a.js";import"./CartesianAxis-CvEFoCYh.js";import"./tags-1ets24TJ.js";import"./Layer-BjEcGSh2.js";import"./Text-D8iqXnIf.js";import"./ZIndexLayer-C3saCtSp.js";import"./Label-BB6Z9AnJ.js";import"./types-BN6Q_LNh.js";import"./getClassNameFromUnknown-Jg1grEQN.js";import"./getRadiusAndStrokeWidthFromDot-Cp_RiBbj.js";import"./Curve-hLUXsxoG.js";import"./step-DZ-x1eB9.js";import"./path-BBMZd4YL.js";import"./useAnimationId-CRu7IZLI.js";import"./dataEntryStyles-tXAuLrNF.js";import"./ActivePoints-B5xS_w82.js";import"./Dot-Dd96e_K-.js";import"./activeStyles-DYE_jiaq.js";import"./Symbols-mVWgwi2D.js";import"./symbol-CE_Ir_IW.js";import"./ErrorBarContext-BtS8vzkd.js";import"./SetGraphicalItem-LUugLiDy.js";import"./ActiveShapeUtils-CsgE729s.js";import"./useEffectiveDataKey-ClOkgdKX.js";import"./CartesianScaleHelper-C9Oze4oB.js";const{expect:w,within:v}=__STORYBOOK_MODULE_TEST__,we={title:"Examples/cartesian/ReferenceLine/ReferenceLineIfOverflow"},t={render:()=>e.createElement(a,{width:"100%",height:500},e.createElement(p,{data:s,margin:{top:5,right:30,left:20,bottom:5}},e.createElement(c,{strokeDasharray:"3 3"}),e.createElement(f,{dataKey:"name"}),e.createElement(l,{type:"number"}),e.createElement(d,{dataKey:"uv"}),e.createElement(h,{ifOverflow:"extendDomain",y:1700}))),play:async({canvasElement:i})=>{const{findByText:m}=v(i);w(await m("1800")).toBeInTheDocument()}},ve=["IfOverflow"];var r,o,n;t.parameters={...t.parameters,docs:{...(r=t.parameters)==null?void 0:r.docs,source:{originalSource:`{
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
