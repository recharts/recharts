import{R as t}from"./iframe-ClyQm9Hu.js";import{d as n}from"./Time-CZh6Vidc.js";import{R as s}from"./zIndexSlice-DfMt2igK.js";import{B as p}from"./BarChart-CXq3WVo4.js";import{X as l}from"./XAxis-CcNUqOS1.js";import{Y as h}from"./YAxis-PLDxn9zD.js";import{B as x}from"./Brush-D0PKfqg-.js";import{B as c}from"./Bar-98M0MZYc.js";import"./preload-helper-Dp1pzeXC.js";import"./resolveDefaultProps-DqTDTo8A.js";import"./get-DkFe6FfX.js";import"./redux-toolkit.esm-BDSKMnq2.js";import"./index-ByqZ55B0.js";import"./index-Bw5DXC3t.js";import"./RechartsWrapper-CVhhxEIN.js";import"./axisSelectors-C0NxymxZ.js";import"./viewport-Cp0ZMX8L.js";import"./PolarUtils-CTnnDHZv.js";import"./diverging-Dlnc71xB.js";import"./index-B9bcNGbV.js";import"./index-CXDEXI04.js";import"./renderedTicksSlice-BhSs45Tq.js";import"./index-BHm9qUTC.js";import"./fillDefinitions-gafHASAo.js";import"./CartesianChart-C3GQvk7t.js";import"./chartDataContext-y8d7QWeX.js";import"./CategoricalChart-CC4LMy0J.js";import"./CartesianAxis-C85-U-RL.js";import"./tags-1ets24TJ.js";import"./Layer-D7GVbr9D.js";import"./Text-C5UDGpkm.js";import"./ZIndexLayer-D0kHSiPg.js";import"./Label-D7MPh_ik.js";import"./types-ByTpv0Jb.js";import"./getTicks-BJ3-elpJ.js";import"./zoomAnimationRegistry-FGvZ-4oc.js";import"./getClassNameFromUnknown-Jg1grEQN.js";import"./once-Cymp7K-m.js";import"./omit-BqXgNNTz.js";import"./dataEntryStyles-DUUF-nm_.js";import"./Rectangle-BIsYiJyF.js";import"./useAnimationId-DaUvde8G.js";import"./util-Dxo8gN5i.js";import"./ActiveShapeUtils-CN0HfzSN.js";import"./tooltipContext-D_H1r4ZI.js";import"./ErrorBarContext-AJCq8Esr.js";import"./activeRowSelectors-DGGLiIBm.js";import"./activeStyles-9-E35Z25.js";import"./SetGraphicalItem-hqFUDFlp.js";import"./getZIndexFromUnknown-CaiuVF0m.js";import"./useEffectiveDataKey-Dz00ls3k.js";const ht={title:"Examples/cartesian/Bar/With Brush and onDragEnd"},e={render:()=>{const[r,m]=t.useState({startIndex:0,endIndex:n.length-1});return t.createElement("div",{style:{width:"100%",height:"calc(100% - 84px)"}},t.createElement("div",null,"Start index:",r.startIndex),t.createElement("div",null,"End index:",r.endIndex),t.createElement(s,null,t.createElement(p,{data:n},t.createElement(l,{dataKey:"value"}),t.createElement(h,null),t.createElement(x,{dataKey:"name",height:30,onDragEnd:d=>{m(d)}}),t.createElement(c,{dataKey:"value"}))))}},xt=["WithBrushAndOnDragEnd"];var a,i,o;e.parameters={...e.parameters,docs:{...(a=e.parameters)==null?void 0:a.docs,source:{originalSource:`{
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
}`,...(o=(i=e.parameters)==null?void 0:i.docs)==null?void 0:o.source}}};export{e as WithBrushAndOnDragEnd,xt as __namedExportsOrder,ht as default};
