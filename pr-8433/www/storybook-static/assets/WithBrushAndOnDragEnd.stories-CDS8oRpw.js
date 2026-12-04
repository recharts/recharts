import{R as t}from"./iframe-BZvJ1PM7.js";import{d as n}from"./Time-CZh6Vidc.js";import{R as s}from"./zIndexSlice-C-GiFEVG.js";import{B as p}from"./BarChart-CAduxhmS.js";import{X as l}from"./XAxis-TRIdngzh.js";import{Y as h}from"./YAxis-BZqH_ii5.js";import{B as x}from"./Brush-c16G1cQI.js";import{B as c}from"./Bar-xehN5cLV.js";import"./preload-helper-Dp1pzeXC.js";import"./resolveDefaultProps-DGmd7J6b.js";import"./get-cmkoey9f.js";import"./redux-toolkit.esm-BDtH1X8R.js";import"./index-BtXYmnGB.js";import"./index-BUuvhhVH.js";import"./RechartsWrapper-Dk-HdjXm.js";import"./axisSelectors-DSTvNXje.js";import"./polarAxisSelectors-B7OhplEi.js";import"./PolarUtils-CTnnDHZv.js";import"./diverging-DH-Qleto.js";import"./index-DlsOTnqa.js";import"./index-Dn9O9r4e.js";import"./renderedTicksSlice-qxrocVJv.js";import"./index-Bax8DsWb.js";import"./fillDefinitions-B2BAUBhN.js";import"./CartesianChart-Dvkb8LSg.js";import"./chartDataContext-DO502E5z.js";import"./CategoricalChart-BKvy85zs.js";import"./CartesianAxis-DPvYgiCW.js";import"./Layer-Dnf8nPwn.js";import"./Text-FmpLt8Cr.js";import"./ZIndexLayer-hL0SmK00.js";import"./Label-BoVTj495.js";import"./types-WVK27M0H.js";import"./getClassNameFromUnknown-Jg1grEQN.js";import"./isBuffer-4us00J3R.js";import"./dataEntryStyles-oXX26DHp.js";import"./tiny-invariant-CopsF_GD.js";import"./Rectangle-CD-fMCpS.js";import"./useAnimationId-Dbyj16JX.js";import"./util-Dxo8gN5i.js";import"./ActiveShapeUtils-BJGYi4fc.js";import"./tooltipContext-BrWYFTMP.js";import"./ErrorBarContext-CzHdDCLf.js";import"./activeStyles-DsjY3PjB.js";import"./SetGraphicalItem-BnmO-A6A.js";import"./getZIndexFromUnknown-UIBq-1QN.js";import"./useEffectiveDataKey-C1IiMlcY.js";import"./useZoomAwareAnimation-BF8isBFK.js";import"./omit-BoaxdmiF.js";import"./isArguments-D_mRQkS-.js";const lt={title:"Examples/cartesian/Bar/With Brush and onDragEnd"},e={render:()=>{const[r,d]=t.useState({startIndex:0,endIndex:n.length-1});return t.createElement("div",{style:{width:"100%",height:"calc(100% - 84px)"}},t.createElement("div",null,"Start index:",r.startIndex),t.createElement("div",null,"End index:",r.endIndex),t.createElement(s,null,t.createElement(p,{data:n},t.createElement(l,{dataKey:"value"}),t.createElement(h,null),t.createElement(x,{dataKey:"name",height:30,onDragEnd:m=>{d(m)}}),t.createElement(c,{dataKey:"value"}))))}},ht=["WithBrushAndOnDragEnd"];var a,i,o;e.parameters={...e.parameters,docs:{...(a=e.parameters)==null?void 0:a.docs,source:{originalSource:`{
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
