import{R as t}from"./iframe-DVtU0N0E.js";import{d as n}from"./Time-CZh6Vidc.js";import{R as s}from"./zIndexSlice-BK7d0DpW.js";import{B as p}from"./BarChart-DEwEYh-V.js";import{X as l}from"./XAxis-Dq-K3ovz.js";import{Y as h}from"./YAxis-C7__K7Cx.js";import{B as x}from"./Brush-Bwd8MyA6.js";import{B as c}from"./Bar-DqeNO_tL.js";import"./preload-helper-Dp1pzeXC.js";import"./resolveDefaultProps-n2izV-fN.js";import"./get-CjriyByo.js";import"./redux-toolkit.esm-DLRu6B22.js";import"./index-D1RFq_Cz.js";import"./index-BpUdN7xy.js";import"./RechartsWrapper-DwftD5Dh.js";import"./axisSelectors-mY6oKJUw.js";import"./polarAxisSelectors-C0J0ynjw.js";import"./PolarUtils-CTnnDHZv.js";import"./diverging-shtQwRm1.js";import"./index-C99k9CkK.js";import"./index-SEgGOxdc.js";import"./renderedTicksSlice-x4VcD6RQ.js";import"./index-Cm-iD8rG.js";import"./fillDefinitions-B2u_letr.js";import"./CartesianChart-CTw6XB28.js";import"./chartDataContext--iOCIHT8.js";import"./CategoricalChart-jvisCXas.js";import"./CartesianAxis-COHsW-qB.js";import"./Layer-CGG1RLmj.js";import"./Text-CwD9qAIi.js";import"./ZIndexLayer-CB56HWwt.js";import"./Label-CeiAtsZo.js";import"./types-BGil_Wxb.js";import"./getClassNameFromUnknown-Jg1grEQN.js";import"./isBuffer-AZzsDYE7.js";import"./dataEntryStyles-BUgymvcQ.js";import"./tiny-invariant-CopsF_GD.js";import"./Rectangle-BV2TPOOd.js";import"./useAnimationId-KA_PVeZZ.js";import"./util-Dxo8gN5i.js";import"./ActiveShapeUtils-Wvw6u__J.js";import"./tooltipContext-BTB0eNBl.js";import"./ErrorBarContext-D2en7b6S.js";import"./activeStyles-DxJh8bvb.js";import"./SetGraphicalItem-CFz_Ld5z.js";import"./getZIndexFromUnknown-zpT16sbM.js";import"./useEffectiveDataKey-Dxumv4aj.js";import"./omit-DYU2XhN5.js";import"./isArguments-yB-y1yaH.js";const pt={title:"Examples/cartesian/Bar/With Brush and onDragEnd"},e={render:()=>{const[r,d]=t.useState({startIndex:0,endIndex:n.length-1});return t.createElement("div",{style:{width:"100%",height:"calc(100% - 84px)"}},t.createElement("div",null,"Start index:",r.startIndex),t.createElement("div",null,"End index:",r.endIndex),t.createElement(s,null,t.createElement(p,{data:n},t.createElement(l,{dataKey:"value"}),t.createElement(h,null),t.createElement(x,{dataKey:"name",height:30,onDragEnd:m=>{d(m)}}),t.createElement(c,{dataKey:"value"}))))}},lt=["WithBrushAndOnDragEnd"];var a,i,o;e.parameters={...e.parameters,docs:{...(a=e.parameters)==null?void 0:a.docs,source:{originalSource:`{
  render: () => {
    const [dragIndexes, setDragIndexes] = React.useState<BrushStartEndIndex>({
      startIndex: 0,
      endIndex: dateWithValueData.length - 1
    });
    return (
      // Calc compensates for the text above the chart
      <div style={{
        width: '100%',
        height: 'calc(100% - 84px)'
      }}>
        <div>
          Start index:
          {dragIndexes.startIndex}
        </div>
        <div>
          End index:
          {dragIndexes.endIndex}
        </div>
        <ResponsiveContainer>
          <BarChart data={dateWithValueData}>
            <XAxis dataKey="value" />
            <YAxis />
            <Brush dataKey="name" height={30} onDragEnd={indexes => {
              setDragIndexes(indexes as BrushStartEndIndex);
            }} />
            <Bar dataKey="value" />
          </BarChart>
        </ResponsiveContainer>
      </div>
    );
  }
}`,...(o=(i=e.parameters)==null?void 0:i.docs)==null?void 0:o.source}}};export{e as WithBrushAndOnDragEnd,lt as __namedExportsOrder,pt as default};
