import{R as t}from"./iframe-DoROXIXx.js";import{d as n}from"./Time-CZh6Vidc.js";import{R as s}from"./zIndexSlice-BP_gxJOx.js";import{B as p}from"./BarChart-Dc55yPMp.js";import{X as l}from"./XAxis-CdVdpEdL.js";import{Y as h}from"./YAxis-q-kZjCBf.js";import{B as x}from"./Brush-CFD8OVRE.js";import{B as c}from"./Bar-Dd9gEYVw.js";import"./preload-helper-Dp1pzeXC.js";import"./resolveDefaultProps-DGcba4qr.js";import"./get-CjriyByo.js";import"./redux-toolkit.esm-DHNvJERx.js";import"./index-BTNO8gk8.js";import"./index-Bu4WBGRu.js";import"./RechartsWrapper-BwwzyfEx.js";import"./axisSelectors-DkbeLPdZ.js";import"./polarAxisSelectors-C4FUVKK1.js";import"./PolarUtils-CTnnDHZv.js";import"./diverging-DKJpozv3.js";import"./index-VIt6nInu.js";import"./index-Ce121vtb.js";import"./renderedTicksSlice-BKcA_P6p.js";import"./index-CSfjm2De.js";import"./fillDefinitions-CrVPA36G.js";import"./CartesianChart-UAgkO2vp.js";import"./chartDataContext-BW8Oc8wP.js";import"./CategoricalChart-CgT39luD.js";import"./CartesianAxis-CnYRF-J6.js";import"./Layer-BVyU9cb_.js";import"./Text-BIpRCIm5.js";import"./ZIndexLayer-DgTk67hs.js";import"./Label-CldlRwo7.js";import"./types-CDhf5U7l.js";import"./getClassNameFromUnknown-Jg1grEQN.js";import"./isBuffer-AZzsDYE7.js";import"./dataEntryStyles-9w3HkX6f.js";import"./tiny-invariant-CopsF_GD.js";import"./Rectangle-Dtx1fVcW.js";import"./useAnimationId-Bp_z6wRU.js";import"./util-Dxo8gN5i.js";import"./ActiveShapeUtils-CyGQ2dGK.js";import"./tooltipContext-CmMYEye-.js";import"./ErrorBarContext-BHckWg0Y.js";import"./activeStyles-CaTZrFFz.js";import"./SetGraphicalItem-tyRUubND.js";import"./getZIndexFromUnknown-BmdlmLEK.js";import"./useEffectiveDataKey-DkDMWThU.js";import"./omit-D18Ix-4B.js";import"./isArguments-yB-y1yaH.js";const pt={title:"Examples/cartesian/Bar/With Brush and onDragEnd"},e={render:()=>{const[r,d]=t.useState({startIndex:0,endIndex:n.length-1});return t.createElement("div",{style:{width:"100%",height:"calc(100% - 84px)"}},t.createElement("div",null,"Start index:",r.startIndex),t.createElement("div",null,"End index:",r.endIndex),t.createElement(s,null,t.createElement(p,{data:n},t.createElement(l,{dataKey:"value"}),t.createElement(h,null),t.createElement(x,{dataKey:"name",height:30,onDragEnd:m=>{d(m)}}),t.createElement(c,{dataKey:"value"}))))}},lt=["WithBrushAndOnDragEnd"];var a,i,o;e.parameters={...e.parameters,docs:{...(a=e.parameters)==null?void 0:a.docs,source:{originalSource:`{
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
