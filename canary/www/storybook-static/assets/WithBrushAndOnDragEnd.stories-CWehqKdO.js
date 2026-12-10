import{R as t}from"./iframe-4zf67emj.js";import{d as n}from"./Time-CZh6Vidc.js";import{R as s}from"./zIndexSlice-CmnnOi26.js";import{B as p}from"./BarChart-D2aIVOHu.js";import{X as l}from"./XAxis-P14lHDjg.js";import{Y as h}from"./YAxis-DdJVXvXR.js";import{B as x}from"./Brush-a2WerPo-.js";import{B as c}from"./Bar-DUPDaxvQ.js";import"./preload-helper-Dp1pzeXC.js";import"./resolveDefaultProps-CihUTLhq.js";import"./get-DkFe6FfX.js";import"./redux-toolkit.esm-DZyS0Lr6.js";import"./index-BAEVwyXN.js";import"./index-PxkqdKd3.js";import"./RechartsWrapper-Dlp0hNs7.js";import"./axisSelectors-_Vyk1mmq.js";import"./polarAxisSelectors-BTopoysG.js";import"./PolarUtils-CTnnDHZv.js";import"./diverging-DjXyNMUD.js";import"./index-CuWI-LPT.js";import"./index-_cYtadyh.js";import"./renderedTicksSlice-67Voeft4.js";import"./index-BA_V5-FP.js";import"./fillDefinitions-B1fP5j6n.js";import"./CartesianChart-BOKfX9HA.js";import"./chartDataContext-Cw639oKW.js";import"./CategoricalChart-DtKeds1M.js";import"./CartesianAxis-C2NzBTI_.js";import"./tags-1ets24TJ.js";import"./Layer-Bdq-vJFd.js";import"./Text-BT0ZFNGA.js";import"./ZIndexLayer-DdbU7yhm.js";import"./Label-CZvAgb7-.js";import"./types-DeALNHLN.js";import"./getClassNameFromUnknown-Jg1grEQN.js";import"./omit-BqXgNNTz.js";import"./dataEntryStyles-sjWgDQU3.js";import"./Rectangle-BTvEguaH.js";import"./useAnimationId-DSlwhIlk.js";import"./util-Dxo8gN5i.js";import"./ActiveShapeUtils-C3MK-2tG.js";import"./tooltipContext-DMnSuHKc.js";import"./ErrorBarContext-B-R0yttX.js";import"./activeStyles-CnGsf2vd.js";import"./SetGraphicalItem-BQTJysrc.js";import"./getZIndexFromUnknown-CrXy-klf.js";import"./useEffectiveDataKey-D3QgqKrQ.js";const mt={title:"Examples/cartesian/Bar/With Brush and onDragEnd"},e={render:()=>{const[r,d]=t.useState({startIndex:0,endIndex:n.length-1});return t.createElement("div",{style:{width:"100%",height:"calc(100% - 84px)"}},t.createElement("div",null,"Start index:",r.startIndex),t.createElement("div",null,"End index:",r.endIndex),t.createElement(s,null,t.createElement(p,{data:n},t.createElement(l,{dataKey:"value"}),t.createElement(h,null),t.createElement(x,{dataKey:"name",height:30,onDragEnd:m=>{d(m)}}),t.createElement(c,{dataKey:"value"}))))}},st=["WithBrushAndOnDragEnd"];var a,i,o;e.parameters={...e.parameters,docs:{...(a=e.parameters)==null?void 0:a.docs,source:{originalSource:`{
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
