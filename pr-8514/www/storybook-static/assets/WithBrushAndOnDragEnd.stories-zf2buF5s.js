import{R as t}from"./iframe-BY-iREL8.js";import{d as n}from"./Time-CZh6Vidc.js";import{R as s}from"./zIndexSlice-DWJwVw3x.js";import{B as p}from"./BarChart-CvkkEMqq.js";import{X as l}from"./XAxis-Bznp-rOV.js";import{Y as h}from"./YAxis-D0Q18cXE.js";import{B as x}from"./Brush-B4wWSqgg.js";import{B as c}from"./Bar-DwyaVqOO.js";import"./preload-helper-Dp1pzeXC.js";import"./resolveDefaultProps-D_v_fIZB.js";import"./get-cmkoey9f.js";import"./redux-toolkit.esm-DsWzmxjJ.js";import"./index-D1TVccWr.js";import"./index-BwxvpEs-.js";import"./RechartsWrapper-CVSSc6go.js";import"./axisSelectors-DKxacYqX.js";import"./polarAxisSelectors-it8dXnl7.js";import"./PolarUtils-CTnnDHZv.js";import"./diverging-ChUVg4ZN.js";import"./index-Bs7uQamf.js";import"./index-lkmwGu-q.js";import"./renderedTicksSlice-xitdyvdR.js";import"./index-DCLVyw2F.js";import"./fillDefinitions-WNOz3HcK.js";import"./CartesianChart-DI3ayuUf.js";import"./chartDataContext-BBdhu34f.js";import"./CategoricalChart-BJKGKOmi.js";import"./CartesianAxis-BLiVZy7X.js";import"./Layer-CV7l8J0l.js";import"./Text-CoG881tD.js";import"./ZIndexLayer-WXrNRI4J.js";import"./Label-3s5u3DKH.js";import"./types-CDyfbEas.js";import"./getClassNameFromUnknown-Jg1grEQN.js";import"./dataEntryStyles-C2iRDb4X.js";import"./Rectangle-Bmr198k-.js";import"./useAnimationId-CclqBAIZ.js";import"./util-Dxo8gN5i.js";import"./ActiveShapeUtils-HR8S_f_j.js";import"./tooltipContext-eKzrByHM.js";import"./ErrorBarContext-BSqqxi5n.js";import"./activeStyles-C1_ayVYl.js";import"./SetGraphicalItem-c8D51SkF.js";import"./getZIndexFromUnknown-DYsyUjo2.js";import"./useEffectiveDataKey-vfvgQa3d.js";import"./useZoomAwareAnimation-BSbleA2W.js";import"./omit-Ck7Iz6M9.js";import"./isArguments-C7VSHx9T.js";const st={title:"Examples/cartesian/Bar/With Brush and onDragEnd"},e={render:()=>{const[r,d]=t.useState({startIndex:0,endIndex:n.length-1});return t.createElement("div",{style:{width:"100%",height:"calc(100% - 84px)"}},t.createElement("div",null,"Start index:",r.startIndex),t.createElement("div",null,"End index:",r.endIndex),t.createElement(s,null,t.createElement(p,{data:n},t.createElement(l,{dataKey:"value"}),t.createElement(h,null),t.createElement(x,{dataKey:"name",height:30,onDragEnd:m=>{d(m)}}),t.createElement(c,{dataKey:"value"}))))}},pt=["WithBrushAndOnDragEnd"];var a,i,o;e.parameters={...e.parameters,docs:{...(a=e.parameters)==null?void 0:a.docs,source:{originalSource:`{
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
