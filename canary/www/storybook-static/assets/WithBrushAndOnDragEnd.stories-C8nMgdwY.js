import{R as t}from"./iframe-BdpCzGqu.js";import{d as n}from"./Time-CZh6Vidc.js";import{R as s}from"./zIndexSlice-DayV1G5v.js";import{B as p}from"./BarChart-h_ehaLeu.js";import{X as l}from"./XAxis-NN7PdKOY.js";import{Y as h}from"./YAxis-B2Tkb1sD.js";import{B as x}from"./Brush-Bnineev8.js";import{B as c}from"./Bar-kia-1hbj.js";import"./preload-helper-Dp1pzeXC.js";import"./resolveDefaultProps-D1p0wi-3.js";import"./get-CjriyByo.js";import"./redux-toolkit.esm-C1ya2Wlg.js";import"./index-DQ4v35bN.js";import"./index-CqNZ9ldg.js";import"./RechartsWrapper-DkGCsAhd.js";import"./axisSelectors-D_X1DQPD.js";import"./polarAxisSelectors-CtV-vhMj.js";import"./PolarUtils-CTnnDHZv.js";import"./diverging-BX1aDndF.js";import"./index-CE9lIKsR.js";import"./index-nNnnvDWz.js";import"./renderedTicksSlice-BLCcjwa_.js";import"./index-C5JhnkJx.js";import"./fillDefinitions-BJyScwPN.js";import"./CartesianChart-DxXz6ODV.js";import"./chartDataContext-BTQoufxn.js";import"./CategoricalChart-CCmyjZdZ.js";import"./CartesianAxis-DhVkLf9p.js";import"./Layer-D0xDKWeu.js";import"./Text-D7WLjuUi.js";import"./ZIndexLayer-BkQKyrx2.js";import"./Label-bYXYNfoE.js";import"./types-CE7IHah8.js";import"./getClassNameFromUnknown-Jg1grEQN.js";import"./isBuffer-AZzsDYE7.js";import"./dataEntryStyles-Dqlrlsux.js";import"./tiny-invariant-CopsF_GD.js";import"./Rectangle-C_f2HfPE.js";import"./useAnimationId-DpnKdLqL.js";import"./util-Dxo8gN5i.js";import"./ActiveShapeUtils-BKNAmvDg.js";import"./tooltipContext-OclCIKwx.js";import"./ErrorBarContext-XaPST0ve.js";import"./activeStyles-DZO2l5xV.js";import"./SetGraphicalItem-FxQgH1LC.js";import"./getZIndexFromUnknown-Cd9FEJXC.js";import"./useEffectiveDataKey-F0ltcMZE.js";import"./omit-BHMsNfUC.js";import"./isArguments-yB-y1yaH.js";const pt={title:"Examples/cartesian/Bar/With Brush and onDragEnd"},e={render:()=>{const[r,d]=t.useState({startIndex:0,endIndex:n.length-1});return t.createElement("div",{style:{width:"100%",height:"calc(100% - 84px)"}},t.createElement("div",null,"Start index:",r.startIndex),t.createElement("div",null,"End index:",r.endIndex),t.createElement(s,null,t.createElement(p,{data:n},t.createElement(l,{dataKey:"value"}),t.createElement(h,null),t.createElement(x,{dataKey:"name",height:30,onDragEnd:m=>{d(m)}}),t.createElement(c,{dataKey:"value"}))))}},lt=["WithBrushAndOnDragEnd"];var a,i,o;e.parameters={...e.parameters,docs:{...(a=e.parameters)==null?void 0:a.docs,source:{originalSource:`{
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
