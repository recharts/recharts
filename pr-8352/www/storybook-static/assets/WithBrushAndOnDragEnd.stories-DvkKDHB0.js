import{R as t}from"./iframe-BteyQLLi.js";import{d as n}from"./Time-CZh6Vidc.js";import{R as s}from"./zIndexSlice-KkKnL4AF.js";import{B as p}from"./BarChart-CqEq7_DI.js";import{X as l}from"./XAxis-CcICTY-P.js";import{Y as h}from"./YAxis-DCTgviED.js";import{B as x}from"./Brush-0-TzL4I0.js";import{B as c}from"./Bar-OXo9Ckjf.js";import"./preload-helper-Dp1pzeXC.js";import"./resolveDefaultProps-CbVM120X.js";import"./get-CjriyByo.js";import"./redux-toolkit.esm-BC0Iet69.js";import"./index-NV8ISt1_.js";import"./index-CU3k8B4e.js";import"./RechartsWrapper-BCVUJ1Ld.js";import"./axisSelectors-tZD1Fyiq.js";import"./polarAxisSelectors-B3E7nJYn.js";import"./PolarUtils-CTnnDHZv.js";import"./diverging-CnlF9MPc.js";import"./index-D9Ez1F5t.js";import"./index-BNQl_BkX.js";import"./renderedTicksSlice-Ct3kA9Qg.js";import"./index-YGGrwK1E.js";import"./fillDefinitions-CIZnlsdk.js";import"./CartesianChart-DYNP8xwX.js";import"./chartDataContext-CSE6SNDv.js";import"./CategoricalChart-DfH_srEx.js";import"./CartesianAxis-Bv-19Z8H.js";import"./Layer-DXDxu31H.js";import"./Text-iIQ8Wuz4.js";import"./ZIndexLayer-Bn2Wo9Nw.js";import"./Label-5uPbcXt-.js";import"./types-By-Hwpik.js";import"./getClassNameFromUnknown-Jg1grEQN.js";import"./isBuffer-AZzsDYE7.js";import"./dataEntryStyles-BLtxkzVI.js";import"./tiny-invariant-CopsF_GD.js";import"./Rectangle-CAcsY1gG.js";import"./useAnimationId-dPNz-GFJ.js";import"./util-Dxo8gN5i.js";import"./ActiveShapeUtils-CH6Io4qj.js";import"./tooltipContext-8HKBrVvN.js";import"./ErrorBarContext-BHAo7Qxr.js";import"./activeStyles-wYrn7Ry-.js";import"./SetGraphicalItem-FW-A9RqM.js";import"./getZIndexFromUnknown-Dfa9fpee.js";import"./useEffectiveDataKey-clWi7gnw.js";import"./omit-DoAIteuL.js";import"./isArguments-yB-y1yaH.js";const pt={title:"Examples/cartesian/Bar/With Brush and onDragEnd"},e={render:()=>{const[r,d]=t.useState({startIndex:0,endIndex:n.length-1});return t.createElement("div",{style:{width:"100%",height:"calc(100% - 84px)"}},t.createElement("div",null,"Start index:",r.startIndex),t.createElement("div",null,"End index:",r.endIndex),t.createElement(s,null,t.createElement(p,{data:n},t.createElement(l,{dataKey:"value"}),t.createElement(h,null),t.createElement(x,{dataKey:"name",height:30,onDragEnd:m=>{d(m)}}),t.createElement(c,{dataKey:"value"}))))}},lt=["WithBrushAndOnDragEnd"];var a,i,o;e.parameters={...e.parameters,docs:{...(a=e.parameters)==null?void 0:a.docs,source:{originalSource:`{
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
