import{R as t}from"./iframe-BIhbIIO3.js";import{d as n}from"./Time-CZh6Vidc.js";import{R as s}from"./zIndexSlice-K47-P8dZ.js";import{B as p}from"./BarChart-t_oOTO4o.js";import{X as l}from"./XAxis-BdLGtB_M.js";import{Y as h}from"./YAxis-CPf8e2EP.js";import{B as x}from"./Brush-BlMwbBwW.js";import{B as c}from"./Bar-CPAY9AJE.js";import"./preload-helper-Dp1pzeXC.js";import"./resolveDefaultProps-BWmQZNrv.js";import"./get-DkFe6FfX.js";import"./redux-toolkit.esm-B90ydxYX.js";import"./index-C-qtlBRV.js";import"./index-Bdt5goKR.js";import"./RechartsWrapper-Bk4tSFUi.js";import"./axisSelectors-VVXvaH2V.js";import"./polarAxisSelectors-Cfc7Lsrm.js";import"./PolarUtils-CTnnDHZv.js";import"./diverging-DjXyNMUD.js";import"./index-O2M0RtZP.js";import"./index-ARnUtcwK.js";import"./renderedTicksSlice-B6krMquY.js";import"./index-B4iZSpQo.js";import"./fillDefinitions-wWdzyFCn.js";import"./CartesianChart-CxFW__ov.js";import"./chartDataContext-Bj5QoBPw.js";import"./CategoricalChart-Dd9Rh9JI.js";import"./CartesianAxis-D3J1TIz6.js";import"./tags-1ets24TJ.js";import"./Layer-Dbsvg8Tr.js";import"./Text-DWrrVuzo.js";import"./ZIndexLayer-B_2WS7je.js";import"./Label-D3wp83bo.js";import"./types-BoCec363.js";import"./getClassNameFromUnknown-Jg1grEQN.js";import"./omit-BqXgNNTz.js";import"./dataEntryStyles--WVJL8K6.js";import"./Rectangle-B_zqwh8E.js";import"./useAnimationId-B5oZ9mXS.js";import"./util-Dxo8gN5i.js";import"./ActiveShapeUtils-BBaL-e3p.js";import"./tooltipContext-BK3xPTtq.js";import"./ErrorBarContext-DNU2Fith.js";import"./activeStyles-DTuJQvym.js";import"./SetGraphicalItem-BKOvnvti.js";import"./getZIndexFromUnknown-Djqno0dU.js";import"./useEffectiveDataKey-D7khUh-T.js";const mt={title:"Examples/cartesian/Bar/With Brush and onDragEnd"},e={render:()=>{const[r,d]=t.useState({startIndex:0,endIndex:n.length-1});return t.createElement("div",{style:{width:"100%",height:"calc(100% - 84px)"}},t.createElement("div",null,"Start index:",r.startIndex),t.createElement("div",null,"End index:",r.endIndex),t.createElement(s,null,t.createElement(p,{data:n},t.createElement(l,{dataKey:"value"}),t.createElement(h,null),t.createElement(x,{dataKey:"name",height:30,onDragEnd:m=>{d(m)}}),t.createElement(c,{dataKey:"value"}))))}},st=["WithBrushAndOnDragEnd"];var a,i,o;e.parameters={...e.parameters,docs:{...(a=e.parameters)==null?void 0:a.docs,source:{originalSource:`{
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
