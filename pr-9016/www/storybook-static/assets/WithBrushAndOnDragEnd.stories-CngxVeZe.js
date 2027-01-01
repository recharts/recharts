import{R as t}from"./iframe-DEAd6Wo0.js";import{d as n}from"./Time-CZh6Vidc.js";import{R as s}from"./zIndexSlice-iGnUsY3n.js";import{B as p}from"./BarChart-DPi-wgRF.js";import{X as l}from"./XAxis-CfYq8CYP.js";import{Y as h}from"./YAxis-DvTqNpF4.js";import{B as x}from"./Brush-CvzegBgz.js";import{B as c}from"./Bar-BtSYAhPj.js";import"./preload-helper-Dp1pzeXC.js";import"./resolveDefaultProps-bh43URPq.js";import"./get-DkFe6FfX.js";import"./redux-toolkit.esm-DeAMI53F.js";import"./index-Css3OBNu.js";import"./index-C8kEbdwq.js";import"./RechartsWrapper-BoWrl-ut.js";import"./axisSelectors-B9WyKUgc.js";import"./viewport-Qmz63llJ.js";import"./PolarUtils-CTnnDHZv.js";import"./diverging-Dlnc71xB.js";import"./index-CxX-5FCd.js";import"./index-CchzHWMQ.js";import"./renderedTicksSlice-Bgbc8ph4.js";import"./index-D3mGVc_j.js";import"./fillDefinitions-BlRkNdT4.js";import"./CartesianChart-u2XNR6ec.js";import"./chartDataContext-DvHmwB0q.js";import"./CategoricalChart-CE_0Ki5z.js";import"./CartesianAxis-BIU72Gvg.js";import"./tags-1ets24TJ.js";import"./Layer-B5HAtNGw.js";import"./Text-DngY6D-s.js";import"./ZIndexLayer-CK233klo.js";import"./Label-BRfSwrcN.js";import"./types-DBkjAx3w.js";import"./getTicks-DRFDsWgw.js";import"./zoomAnimationRegistry-CxsjsA1u.js";import"./getClassNameFromUnknown-Jg1grEQN.js";import"./getZIndexFromUnknown-m4e814ux.js";import"./once-Cymp7K-m.js";import"./omit-BqXgNNTz.js";import"./dataEntryStyles-DfEIztSn.js";import"./Rectangle-DcJ-MexE.js";import"./useAnimationId-BZbYyIi0.js";import"./util-Dxo8gN5i.js";import"./ActiveShapeUtils-umPMuJoa.js";import"./tooltipContext-CLgV0ZMZ.js";import"./ErrorBarContext-DNblaVd1.js";import"./activeRowSelectors-CLobwyvQ.js";import"./activeStyles-DObGsjaI.js";import"./SetGraphicalItem-BLwI5QF_.js";import"./useEffectiveDataKey-2wuWXZNd.js";import"./combineBarPosition-EOzJj2Oh.js";const xt={title:"Examples/cartesian/Bar/With Brush and onDragEnd"},e={render:()=>{const[r,m]=t.useState({startIndex:0,endIndex:n.length-1});return t.createElement("div",{style:{width:"100%",height:"calc(100% - 84px)"}},t.createElement("div",null,"Start index:",r.startIndex),t.createElement("div",null,"End index:",r.endIndex),t.createElement(s,null,t.createElement(p,{data:n},t.createElement(l,{dataKey:"value"}),t.createElement(h,null),t.createElement(x,{dataKey:"name",height:30,onDragEnd:d=>{m(d)}}),t.createElement(c,{dataKey:"value"}))))}},ct=["WithBrushAndOnDragEnd"];var a,i,o;e.parameters={...e.parameters,docs:{...(a=e.parameters)==null?void 0:a.docs,source:{originalSource:`{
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
}`,...(o=(i=e.parameters)==null?void 0:i.docs)==null?void 0:o.source}}};export{e as WithBrushAndOnDragEnd,ct as __namedExportsOrder,xt as default};
