import{R as r}from"./iframe-DY0cab1n.js";import{g as l}from"./utils-ePvtT4un.js";import{S as m}from"./ScatterChartArgs-NHaQNN0b.js";import{S as p}from"./ScatterChart-DhIKqjgQ.js";import{C as d}from"./CartesianGrid-DPtGo8Pr.js";import{X as c}from"./XAxis-l3egJzT5.js";import{Y as y}from"./YAxis-BP-NEMMh.js";import{S as h}from"./Scatter-c7lZDgcw.js";import{E as e}from"./ErrorBar-1lQuM3OA.js";import{T as u}from"./Tooltip-gHWF4mZd.js";import"./preload-helper-Dp1pzeXC.js";import"./RechartsWrapper-CAIaUiJ6.js";import"./zIndexSlice-u6wS7RoV.js";import"./resolveDefaultProps-CxsggmJ9.js";import"./get-DkFe6FfX.js";import"./redux-toolkit.esm-dKkD9Z5R.js";import"./index-DOFGIufZ.js";import"./index-3hk24qS7.js";import"./axisSelectors-BlqDqP4K.js";import"./viewport-BD9dW03t.js";import"./PolarUtils-CTnnDHZv.js";import"./diverging-Dlnc71xB.js";import"./index-DJvkqKrB.js";import"./index-R6Nxc9Ds.js";import"./renderedTicksSlice-D-RW7Qgb.js";import"./index-C2_wYHP0.js";import"./fillDefinitions-lGOyA7Ua.js";import"./CartesianChart-7dLs5XKn.js";import"./chartDataContext-BhIvk1Uz.js";import"./CategoricalChart-CVjvgKoX.js";import"./getTicks-BwDyCP0h.js";import"./Text-DY_PIRYT.js";import"./ZIndexLayer-Cg8C5_HA.js";import"./CartesianAxis-BV3e1D9D.js";import"./tags-1ets24TJ.js";import"./Layer-CsDevnM-.js";import"./Label-B6d5tSz2.js";import"./types-DiEhtpIb.js";import"./zoomAnimationRegistry-B4s5ATPV.js";import"./getClassNameFromUnknown-Jg1grEQN.js";import"./once-Cymp7K-m.js";import"./dataEntryStyles-B4iKC0SC.js";import"./tooltipContext-CT16sEEQ.js";import"./Curve--1m9e-ya.js";import"./step-vvJsijkm.js";import"./path-BBMZd4YL.js";import"./Symbols-inzHy8iT.js";import"./symbol-DUTbga3W.js";import"./ActiveShapeUtils-CYihIWyy.js";import"./ErrorBarContext-noxEElCD.js";import"./activeRowSelectors-C5SnDeQZ.js";import"./activeStyles-CgwPzNcT.js";import"./useAnimationId-CBmBcdVN.js";import"./SetGraphicalItem-BXB5q6wi.js";import"./useEffectiveDataKey-lgH-Pndi.js";import"./CSSTransitionAnimate-DdjHH8mk.js";import"./util-Dxo8gN5i.js";import"./getUniqPayload-Cp6Jdj9a.js";import"./uniqBy-DEckz2wg.js";import"./Cross-DDyd1E4G.js";import"./Rectangle-CY53MLcV.js";import"./Sector-rkapLW4r.js";const Sr={component:p,argTypes:m,docs:{autodocs:!1}},t={render:o=>{const s=[{x:100,y:200,errorY:30,errorX:30},{x:120,y:100,errorY:[500,30],errorX:[200,30]},{x:170,y:300,errorY:[10,20],errorX:20},{x:140,y:250,errorY:30,errorX:20},{x:150,y:400,errorY:[20,300],errorX:30},{x:110,y:280,errorY:40,errorX:40}];return r.createElement(p,{width:400,height:400,margin:{top:20,right:20,bottom:20,left:20},layout:o.layout},r.createElement(d,null),r.createElement(c,{type:"number",dataKey:"x",name:"stature",unit:"cm",allowDataOverflow:o.allowDataOverflow}),r.createElement(y,{type:"number",dataKey:"y",name:"weight",unit:"kg",allowDataOverflow:o.allowDataOverflow}),r.createElement(h,{name:"A school",data:s,fill:"blue"},r.createElement(e,{dataKey:"errorX",width:2,strokeWidth:3,stroke:"green",direction:"x"}),r.createElement(e,{dataKey:"errorY",width:4,strokeWidth:2,stroke:"red",direction:"y"})),r.createElement(u,{cursor:{strokeDasharray:"3 3"}}))},args:l(m),parameters:{controls:{include:["layout","allowDataOverflow"]}}},Dr=["WithErrorBarsAndExtendedDomain"];var a,n,i;t.parameters={...t.parameters,docs:{...(a=t.parameters)==null?void 0:a.docs,source:{originalSource:`{
  render: (args: Args) => {
    const data = [{
      x: 100,
      y: 200,
      errorY: 30,
      errorX: 30
    }, {
      x: 120,
      y: 100,
      errorY: [500, 30],
      errorX: [200, 30]
    }, {
      x: 170,
      y: 300,
      errorY: [10, 20],
      errorX: 20
    }, {
      x: 140,
      y: 250,
      errorY: 30,
      errorX: 20
    }, {
      x: 150,
      y: 400,
      errorY: [20, 300],
      errorX: 30
    }, {
      x: 110,
      y: 280,
      errorY: 40,
      errorX: 40
    }];
    return <ScatterChart width={400} height={400} margin={{
      top: 20,
      right: 20,
      bottom: 20,
      left: 20
    }} layout={args.layout}>
        <CartesianGrid />
        <XAxis type="number" dataKey="x" name="stature" unit="cm" allowDataOverflow={args.allowDataOverflow} />
        <YAxis type="number" dataKey="y" name="weight" unit="kg" allowDataOverflow={args.allowDataOverflow} />
        <Scatter name="A school" data={data} fill="blue">
          {/* This ErrorBar does render, but it does not extend the domain of XAxis unfortunately */}
          <ErrorBar dataKey="errorX" width={2} strokeWidth={3} stroke="green" direction="x" />
          <ErrorBar dataKey="errorY" width={4} strokeWidth={2} stroke="red" direction="y" />
        </Scatter>
        <Tooltip cursor={{
        strokeDasharray: '3 3'
      }} />
      </ScatterChart>;
  },
  args: getStoryArgsFromArgsTypesObject(ScatterChartArgs),
  parameters: {
    controls: {
      include: ['layout', 'allowDataOverflow']
    }
  }
}`,...(i=(n=t.parameters)==null?void 0:n.docs)==null?void 0:i.source}}};export{t as WithErrorBarsAndExtendedDomain,Dr as __namedExportsOrder,Sr as default};
