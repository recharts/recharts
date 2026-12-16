import{R as t}from"./iframe-C8WzLcL-.js";import{d as n}from"./Time-CZh6Vidc.js";import{R as s}from"./zIndexSlice-Bi3YIPUw.js";import{B as p}from"./BarChart-D6c08djB.js";import{X as l}from"./XAxis-BfPi4vDZ.js";import{Y as h}from"./YAxis-CsspcPYt.js";import{B as x}from"./Brush-CzRKKGCK.js";import{B as c}from"./Bar-BLegBGm0.js";import"./preload-helper-Dp1pzeXC.js";import"./resolveDefaultProps-OfTJDugL.js";import"./get-DkFe6FfX.js";import"./redux-toolkit.esm-h9QZuGwu.js";import"./index-C1GVWbHL.js";import"./index-C44M9mNB.js";import"./RechartsWrapper-CyWDYFc3.js";import"./axisSelectors-CYGUEtF-.js";import"./polarAxisSelectors-DUzTCmfg.js";import"./PolarUtils-CTnnDHZv.js";import"./diverging-DjXyNMUD.js";import"./index-BOEw3_g-.js";import"./index-Bse_8bc5.js";import"./renderedTicksSlice-DnJAWOGi.js";import"./index-CV6zTzNI.js";import"./fillDefinitions-BOfLsW5H.js";import"./CartesianChart-BUZ4UiGb.js";import"./chartDataContext-B4KdTtal.js";import"./CategoricalChart-Bsbsh5q7.js";import"./CartesianAxis-dwzG4X9-.js";import"./tags-1ets24TJ.js";import"./Layer-CWrj9N4-.js";import"./Text-CcOKgK42.js";import"./ZIndexLayer-BtFBmlxY.js";import"./Label-BW7OeOik.js";import"./types-Dka_elXD.js";import"./getClassNameFromUnknown-Jg1grEQN.js";import"./omit-BqXgNNTz.js";import"./dataEntryStyles-CyDt4jHV.js";import"./Rectangle-BurShZ1y.js";import"./useAnimationId-BZT5DK83.js";import"./util-Dxo8gN5i.js";import"./ActiveShapeUtils-Ta8sS03S.js";import"./tooltipContext-BhJihJtY.js";import"./ErrorBarContext-CIpcSVVB.js";import"./activeStyles-BV0d9NUc.js";import"./SetGraphicalItem-0IC_yqP0.js";import"./getZIndexFromUnknown-u9DbIHvx.js";import"./useEffectiveDataKey-mjrY4sxR.js";const mt={title:"Examples/cartesian/Bar/With Brush and onDragEnd"},e={render:()=>{const[r,d]=t.useState({startIndex:0,endIndex:n.length-1});return t.createElement("div",{style:{width:"100%",height:"calc(100% - 84px)"}},t.createElement("div",null,"Start index:",r.startIndex),t.createElement("div",null,"End index:",r.endIndex),t.createElement(s,null,t.createElement(p,{data:n},t.createElement(l,{dataKey:"value"}),t.createElement(h,null),t.createElement(x,{dataKey:"name",height:30,onDragEnd:m=>{d(m)}}),t.createElement(c,{dataKey:"value"}))))}},st=["WithBrushAndOnDragEnd"];var a,i,o;e.parameters={...e.parameters,docs:{...(a=e.parameters)==null?void 0:a.docs,source:{originalSource:`{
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
}`,...(o=(i=e.parameters)==null?void 0:i.docs)==null?void 0:o.source}}};export{e as WithBrushAndOnDragEnd,st as __namedExportsOrder,mt as default};
