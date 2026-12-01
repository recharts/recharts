import{R as t}from"./iframe-u1xCTAW2.js";import{d as n}from"./Time-CZh6Vidc.js";import{R as s}from"./zIndexSlice-BuBApvkl.js";import{B as p}from"./BarChart-f1Asxviz.js";import{X as l}from"./XAxis-DtuVrTc_.js";import{Y as h}from"./YAxis-DONpnTyB.js";import{B as x}from"./Brush-COtxUu_o.js";import{B as c}from"./Bar-DrJIoONg.js";import"./preload-helper-Dp1pzeXC.js";import"./resolveDefaultProps-Cw7JMETi.js";import"./get-cmkoey9f.js";import"./redux-toolkit.esm-BgVjGbC9.js";import"./index-Cg0cU_uw.js";import"./index-C6DwbUyl.js";import"./RechartsWrapper-DwrQi-1d.js";import"./axisSelectors-Bp7MKrku.js";import"./polarAxisSelectors-DPnnWi84.js";import"./PolarUtils-CTnnDHZv.js";import"./diverging-BOsEBQmo.js";import"./index-RzvIT3DF.js";import"./index-92KwmuRc.js";import"./renderedTicksSlice-CsT9hj6E.js";import"./index-BGvo_Mkz.js";import"./fillDefinitions-qbJJd4kg.js";import"./CartesianChart-B-KwrFm1.js";import"./chartDataContext-ClF65Mmp.js";import"./CategoricalChart-y76Q3jeo.js";import"./CartesianAxis-Mj97baEt.js";import"./Layer-CaQKJFkG.js";import"./Text-CWLns9Dt.js";import"./ZIndexLayer-Do12BoKr.js";import"./Label-CxV6AjGt.js";import"./types-CUKKA6L7.js";import"./getClassNameFromUnknown-Jg1grEQN.js";import"./isBuffer-4us00J3R.js";import"./dataEntryStyles-WstE-dSO.js";import"./tiny-invariant-CopsF_GD.js";import"./Rectangle-B00gqT_C.js";import"./useAnimationId-BTQzrLH6.js";import"./util-Dxo8gN5i.js";import"./ActiveShapeUtils-R88qMPyv.js";import"./tooltipContext-DTwatc85.js";import"./ErrorBarContext-Cy665MFW.js";import"./activeStyles-in0opgbm.js";import"./SetGraphicalItem-BbxXO6a3.js";import"./getZIndexFromUnknown-CsBoRY6T.js";import"./useEffectiveDataKey-DL1rIyOy.js";import"./useZoomAwareAnimation-BKu6fE8y.js";import"./omit-Do8yEoON.js";import"./isArguments-D_mRQkS-.js";const lt={title:"Examples/cartesian/Bar/With Brush and onDragEnd"},e={render:()=>{const[r,d]=t.useState({startIndex:0,endIndex:n.length-1});return t.createElement("div",{style:{width:"100%",height:"calc(100% - 84px)"}},t.createElement("div",null,"Start index:",r.startIndex),t.createElement("div",null,"End index:",r.endIndex),t.createElement(s,null,t.createElement(p,{data:n},t.createElement(l,{dataKey:"value"}),t.createElement(h,null),t.createElement(x,{dataKey:"name",height:30,onDragEnd:m=>{d(m)}}),t.createElement(c,{dataKey:"value"}))))}},ht=["WithBrushAndOnDragEnd"];var a,i,o;e.parameters={...e.parameters,docs:{...(a=e.parameters)==null?void 0:a.docs,source:{originalSource:`{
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
}`,...(o=(i=e.parameters)==null?void 0:i.docs)==null?void 0:o.source}}};export{e as WithBrushAndOnDragEnd,ht as __namedExportsOrder,lt as default};
