import{R as t}from"./iframe-DHWBvlXi.js";import{d as n}from"./Time-CZh6Vidc.js";import{R as s}from"./zIndexSlice-BcGk3Fc4.js";import{B as p}from"./BarChart-mDVzM2U_.js";import{X as l}from"./XAxis-B3HgEWrK.js";import{Y as h}from"./YAxis-CLpqgkh2.js";import{B as x}from"./Brush-CdChQQ6K.js";import{B as c}from"./Bar-CiVCkIvQ.js";import"./preload-helper-Dp1pzeXC.js";import"./resolveDefaultProps-Bqqk4yoz.js";import"./get-cmkoey9f.js";import"./redux-toolkit.esm-B-q2SgOJ.js";import"./index-DBEH4e3K.js";import"./index-BMhYwxbm.js";import"./RechartsWrapper-XmiohhEx.js";import"./axisSelectors-BBOtORug.js";import"./polarAxisSelectors-BI5UiJ8r.js";import"./PolarUtils-CTnnDHZv.js";import"./diverging-B6iGtTLG.js";import"./index-fcwDqutU.js";import"./index-HTPsjNQo.js";import"./renderedTicksSlice-Dz8vjfaZ.js";import"./index-BakEhIlh.js";import"./fillDefinitions-DKQklaKS.js";import"./CartesianChart-Dolvc4yk.js";import"./chartDataContext-BgXFJGzY.js";import"./CategoricalChart-DqpgQ3rE.js";import"./CartesianAxis-DceEC92R.js";import"./Layer-C0o-r4cQ.js";import"./Text-BlFB4WQf.js";import"./ZIndexLayer--aAicxP1.js";import"./Label-Ce3j4fvX.js";import"./types-D3yZF-f4.js";import"./getClassNameFromUnknown-Jg1grEQN.js";import"./dataEntryStyles-DeeYz7o-.js";import"./Rectangle-CfIe1NCb.js";import"./useAnimationId-BJhcgvzm.js";import"./util-Dxo8gN5i.js";import"./ActiveShapeUtils-CPGmVZf5.js";import"./tooltipContext-CuIDEWVf.js";import"./ErrorBarContext-u6mCNPCf.js";import"./activeStyles-Dvi_WpPF.js";import"./SetGraphicalItem-DbLQWiWM.js";import"./getZIndexFromUnknown-DHK7FSF7.js";import"./useEffectiveDataKey-CpI260r0.js";import"./useZoomAwareAnimation-DFB_N62P.js";import"./omit-DVHN0DGW.js";import"./isArguments-De_-EqMc.js";const st={title:"Examples/cartesian/Bar/With Brush and onDragEnd"},e={render:()=>{const[r,d]=t.useState({startIndex:0,endIndex:n.length-1});return t.createElement("div",{style:{width:"100%",height:"calc(100% - 84px)"}},t.createElement("div",null,"Start index:",r.startIndex),t.createElement("div",null,"End index:",r.endIndex),t.createElement(s,null,t.createElement(p,{data:n},t.createElement(l,{dataKey:"value"}),t.createElement(h,null),t.createElement(x,{dataKey:"name",height:30,onDragEnd:m=>{d(m)}}),t.createElement(c,{dataKey:"value"}))))}},pt=["WithBrushAndOnDragEnd"];var a,i,o;e.parameters={...e.parameters,docs:{...(a=e.parameters)==null?void 0:a.docs,source:{originalSource:`{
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
}`,...(o=(i=e.parameters)==null?void 0:i.docs)==null?void 0:o.source}}};export{e as WithBrushAndOnDragEnd,pt as __namedExportsOrder,st as default};
