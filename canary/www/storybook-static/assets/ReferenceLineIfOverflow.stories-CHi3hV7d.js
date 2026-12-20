import{R as e}from"./iframe-_oN8qlaB.js";import{R as a}from"./zIndexSlice-LAgLZdiR.js";import{C as p}from"./ComposedChart-Cap1zUfG.js";import{p as s}from"./Page-Cj8EiXz7.js";import{C as c}from"./CartesianGrid-pzVhcQE_.js";import{X as f}from"./XAxis-ChzXB6tm.js";import{Y as l}from"./YAxis-CpMl2luH.js";import{L as d}from"./Line-7IC-1-RK.js";import{R as h}from"./ReferenceLine-tgJ5kJpi.js";import"./preload-helper-Dp1pzeXC.js";import"./resolveDefaultProps-DocPyE7Q.js";import"./get-DkFe6FfX.js";import"./redux-toolkit.esm-CwZe3eP1.js";import"./index-b23Wh1EV.js";import"./index-0gpxMmIP.js";import"./RechartsWrapper-DT2oHoSx.js";import"./axisSelectors-CLEpDDXY.js";import"./polarAxisSelectors-BPAvvJzR.js";import"./PolarUtils-CTnnDHZv.js";import"./diverging-DjXyNMUD.js";import"./index-Cr7xkzwZ.js";import"./index-CW_ENX0d.js";import"./renderedTicksSlice-B3Zxu1sT.js";import"./index-BVSr5jNx.js";import"./fillDefinitions-DkeiImhb.js";import"./CartesianChart-CJOENLQc.js";import"./chartDataContext-HwIfxLnI.js";import"./CategoricalChart-BT2t0eFf.js";import"./CartesianAxis-DyB1Prdt.js";import"./tags-1ets24TJ.js";import"./Layer-CIBOJv0k.js";import"./Text-CakVWRzC.js";import"./ZIndexLayer-CY1z7_7O.js";import"./Label-BVTTU7QA.js";import"./types-DFuaj5TJ.js";import"./getClassNameFromUnknown-Jg1grEQN.js";import"./getMaxDotSize-CeDcLJgh.js";import"./dataEntryStyles-DgLzIJCz.js";import"./Curve-BhaN-skt.js";import"./step-DH6x52OP.js";import"./path-BBMZd4YL.js";import"./useAnimationId-DjQ-Y_M9.js";import"./ActivePoints-BIYLXNHh.js";import"./Dot-BPdSwiz_.js";import"./Symbols-Bvjy6RRl.js";import"./symbol-JpOCX-wa.js";import"./activeStyles-BSYtPPK3.js";import"./ErrorBarContext-KHQ1W4ZS.js";import"./SetGraphicalItem-CGbnwWOp.js";import"./ActiveShapeUtils-DarHKRA6.js";import"./useEffectiveDataKey-G-UwKv1Q.js";import"./CartesianScaleHelper-C9Oze4oB.js";const{expect:w,within:v}=__STORYBOOK_MODULE_TEST__,we={title:"Examples/cartesian/ReferenceLine/ReferenceLineIfOverflow"},t={render:()=>e.createElement(a,{width:"100%",height:500},e.createElement(p,{data:s,margin:{top:5,right:30,left:20,bottom:5}},e.createElement(c,{strokeDasharray:"3 3"}),e.createElement(f,{dataKey:"name"}),e.createElement(l,{type:"number"}),e.createElement(d,{dataKey:"uv"}),e.createElement(h,{ifOverflow:"extendDomain",y:1700}))),play:async({canvasElement:i})=>{const{findByText:m}=v(i);w(await m("1800")).toBeInTheDocument()}},ve=["IfOverflow"];var r,o,n;t.parameters={...t.parameters,docs:{...(r=t.parameters)==null?void 0:r.docs,source:{originalSource:`{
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
