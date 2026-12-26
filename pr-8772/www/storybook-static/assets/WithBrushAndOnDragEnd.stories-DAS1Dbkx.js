import{R as t}from"./iframe-DabUWUn0.js";import{d as n}from"./Time-CZh6Vidc.js";import{R as s}from"./zIndexSlice-BJf4LB8I.js";import{B as p}from"./BarChart-DN6oLB8F.js";import{X as l}from"./XAxis-S3XRKnUk.js";import{Y as h}from"./YAxis-BPwpNzP5.js";import{B as x}from"./Brush-mjQbJOFh.js";import{B as c}from"./Bar-COcl6Rwy.js";import"./preload-helper-Dp1pzeXC.js";import"./resolveDefaultProps-CP-_Zx8e.js";import"./get-DkFe6FfX.js";import"./redux-toolkit.esm-aFg4f_oe.js";import"./index-DReIpD8-.js";import"./index-7BpXe_R1.js";import"./RechartsWrapper-y_6xbEW8.js";import"./axisSelectors-BFlwnFn8.js";import"./polarAxisSelectors-B7GeGqTo.js";import"./PolarUtils-CTnnDHZv.js";import"./diverging-Dlnc71xB.js";import"./index-De5MHpkT.js";import"./index-CYy92Zzi.js";import"./renderedTicksSlice-Dr7IC7XW.js";import"./index-DR26ltC9.js";import"./fillDefinitions-CmW6Lr5C.js";import"./CartesianChart-Ao3cbRMz.js";import"./chartDataContext-raOMb37b.js";import"./CategoricalChart-CSqEWlkE.js";import"./CartesianAxis-BatTWWor.js";import"./tags-1ets24TJ.js";import"./Layer-BXURfu4H.js";import"./Text-o32KNi8l.js";import"./ZIndexLayer-s3kuAGpR.js";import"./Label-DVg1Hyrs.js";import"./types-Bmj7yXdv.js";import"./getClassNameFromUnknown-Jg1grEQN.js";import"./zoomAnimationRegistry-GgC2vKxn.js";import"./once-Cymp7K-m.js";import"./omit-BqXgNNTz.js";import"./dataEntryStyles-MY0h5G2e.js";import"./Rectangle-D3T5mvyr.js";import"./useAnimationId-mbFBB5hc.js";import"./util-Dxo8gN5i.js";import"./ActiveShapeUtils-D5rPaoQb.js";import"./tooltipContext-DNuQCCct.js";import"./ErrorBarContext-B_l6D27n.js";import"./activeStyles-BqkwkOTq.js";import"./SetGraphicalItem-BiXE1dYn.js";import"./getZIndexFromUnknown-GDNO1avR.js";import"./useEffectiveDataKey-CG_TwFhd.js";const pt={title:"Examples/cartesian/Bar/With Brush and onDragEnd"},e={render:()=>{const[r,d]=t.useState({startIndex:0,endIndex:n.length-1});return t.createElement("div",{style:{width:"100%",height:"calc(100% - 84px)"}},t.createElement("div",null,"Start index:",r.startIndex),t.createElement("div",null,"End index:",r.endIndex),t.createElement(s,null,t.createElement(p,{data:n},t.createElement(l,{dataKey:"value"}),t.createElement(h,null),t.createElement(x,{dataKey:"name",height:30,onDragEnd:m=>{d(m)}}),t.createElement(c,{dataKey:"value"}))))}},lt=["WithBrushAndOnDragEnd"];var a,i,o;e.parameters={...e.parameters,docs:{...(a=e.parameters)==null?void 0:a.docs,source:{originalSource:`{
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
