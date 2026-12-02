import{R as t}from"./iframe-CnHBErZP.js";import{d as n}from"./Time-CZh6Vidc.js";import{R as s}from"./zIndexSlice-D8bRGdqu.js";import{B as p}from"./BarChart-Y_tTNjG-.js";import{X as l}from"./XAxis-D5G7_rSG.js";import{Y as h}from"./YAxis-D3JoOyU-.js";import{B as x}from"./Brush-Bxj3Okpm.js";import{B as c}from"./Bar-DagM2JTf.js";import"./preload-helper-Dp1pzeXC.js";import"./resolveDefaultProps-DFuZL2FR.js";import"./get-cmkoey9f.js";import"./redux-toolkit.esm-B0TdJgHx.js";import"./index-C0wEowCW.js";import"./index-Igi17d_M.js";import"./RechartsWrapper-BsOIxC0T.js";import"./axisSelectors-CPEkDDl9.js";import"./polarAxisSelectors-CFlGBGns.js";import"./PolarUtils-CTnnDHZv.js";import"./diverging-BN4FGTtD.js";import"./index-DKAiSXlQ.js";import"./index-ZhcGyP8v.js";import"./renderedTicksSlice-CeoIg3_0.js";import"./index-BE9_dK_V.js";import"./fillDefinitions-D8DiO8sh.js";import"./CartesianChart-Cw7BBLV6.js";import"./chartDataContext-cqu8cDje.js";import"./CategoricalChart-DEovEIRw.js";import"./CartesianAxis-CiI3ApCM.js";import"./Layer-gGVSn6_D.js";import"./Text-BLVvkBGv.js";import"./ZIndexLayer-B1gQQKU0.js";import"./Label-DBO28X7V.js";import"./types-DeXIhCLj.js";import"./getClassNameFromUnknown-Jg1grEQN.js";import"./isBuffer-4us00J3R.js";import"./dataEntryStyles-B80gy-7p.js";import"./tiny-invariant-CopsF_GD.js";import"./Rectangle-DFFEcJSB.js";import"./useAnimationId-D7i8gVLi.js";import"./util-Dxo8gN5i.js";import"./ActiveShapeUtils-BglqV0BD.js";import"./tooltipContext-B2jali06.js";import"./ErrorBarContext-D-3fIrTf.js";import"./activeStyles-CdT17Vc2.js";import"./SetGraphicalItem-BLFArc4k.js";import"./getZIndexFromUnknown-CepyB9Kk.js";import"./useEffectiveDataKey-Br8WJoO1.js";import"./useZoomAwareAnimation-C9mZoGjB.js";import"./omit-0NKHLjFV.js";import"./isArguments-D_mRQkS-.js";const lt={title:"Examples/cartesian/Bar/With Brush and onDragEnd"},e={render:()=>{const[r,d]=t.useState({startIndex:0,endIndex:n.length-1});return t.createElement("div",{style:{width:"100%",height:"calc(100% - 84px)"}},t.createElement("div",null,"Start index:",r.startIndex),t.createElement("div",null,"End index:",r.endIndex),t.createElement(s,null,t.createElement(p,{data:n},t.createElement(l,{dataKey:"value"}),t.createElement(h,null),t.createElement(x,{dataKey:"name",height:30,onDragEnd:m=>{d(m)}}),t.createElement(c,{dataKey:"value"}))))}},ht=["WithBrushAndOnDragEnd"];var a,i,o;e.parameters={...e.parameters,docs:{...(a=e.parameters)==null?void 0:a.docs,source:{originalSource:`{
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
