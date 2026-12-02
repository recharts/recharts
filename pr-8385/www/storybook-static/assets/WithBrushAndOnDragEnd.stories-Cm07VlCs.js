import{R as t}from"./iframe-ssB97VFy.js";import{d as n}from"./Time-CZh6Vidc.js";import{R as s}from"./zIndexSlice-BkO4yXRr.js";import{B as p}from"./BarChart-D7tkGh9_.js";import{X as l}from"./XAxis-DXICTPjs.js";import{Y as h}from"./YAxis-pi51liIP.js";import{B as x}from"./Brush-eiZ9Qx1m.js";import{B as c}from"./Bar-C8kn3QNK.js";import"./preload-helper-Dp1pzeXC.js";import"./resolveDefaultProps-DcB6GwQ6.js";import"./get-cmkoey9f.js";import"./redux-toolkit.esm-Ds3ReRGE.js";import"./index-Bsi0CGWt.js";import"./index-Gd4s83dS.js";import"./RechartsWrapper-qpoBbeFm.js";import"./axisSelectors-B0pxib0x.js";import"./polarAxisSelectors-yumvlOGB.js";import"./PolarUtils-CTnnDHZv.js";import"./diverging-CLxxagxu.js";import"./index-CW4bITkp.js";import"./index-D7LyjAzI.js";import"./renderedTicksSlice-BWDMZWGR.js";import"./index-B0XWVeAJ.js";import"./fillDefinitions-CH-m7UPh.js";import"./CartesianChart-DS-UIAog.js";import"./chartDataContext-C04wYlJL.js";import"./CategoricalChart-Dh8e4vAZ.js";import"./CartesianAxis-GzhIEFj6.js";import"./Layer-D_lzSiMM.js";import"./Text-E0iqMDcP.js";import"./ZIndexLayer-BuQWJSVb.js";import"./Label-qRv1ypnL.js";import"./types-z0NGm46m.js";import"./getClassNameFromUnknown-Jg1grEQN.js";import"./isBuffer-4us00J3R.js";import"./dataEntryStyles-CVmW7y1P.js";import"./tiny-invariant-CopsF_GD.js";import"./Rectangle-D85du6Ul.js";import"./useAnimationId-70lPX6YO.js";import"./util-Dxo8gN5i.js";import"./ActiveShapeUtils-7rjTbeaE.js";import"./tooltipContext-ChUGbQkQ.js";import"./ErrorBarContext-DKewM9a9.js";import"./activeStyles-QTzZtqU-.js";import"./SetGraphicalItem-81L1GKna.js";import"./getZIndexFromUnknown-BQ2XJ3U5.js";import"./useEffectiveDataKey-BoqzQC4u.js";import"./useZoomAwareAnimation-C-dun3rJ.js";import"./omit-B5OjWRKj.js";import"./isArguments-D_mRQkS-.js";const lt={title:"Examples/cartesian/Bar/With Brush and onDragEnd"},e={render:()=>{const[r,d]=t.useState({startIndex:0,endIndex:n.length-1});return t.createElement("div",{style:{width:"100%",height:"calc(100% - 84px)"}},t.createElement("div",null,"Start index:",r.startIndex),t.createElement("div",null,"End index:",r.endIndex),t.createElement(s,null,t.createElement(p,{data:n},t.createElement(l,{dataKey:"value"}),t.createElement(h,null),t.createElement(x,{dataKey:"name",height:30,onDragEnd:m=>{d(m)}}),t.createElement(c,{dataKey:"value"}))))}},ht=["WithBrushAndOnDragEnd"];var a,i,o;e.parameters={...e.parameters,docs:{...(a=e.parameters)==null?void 0:a.docs,source:{originalSource:`{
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
