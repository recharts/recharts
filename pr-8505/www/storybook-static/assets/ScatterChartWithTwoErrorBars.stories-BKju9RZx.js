import{R as r}from"./iframe-BsA5CqBd.js";import{g as l}from"./utils-ePvtT4un.js";import{S as m}from"./ScatterChartArgs-DEvV8CfA.js";import{S as p}from"./ScatterChart-CiWkberk.js";import{C as d}from"./CartesianGrid-BMk4JttY.js";import{X as c}from"./XAxis-B85BYO7c.js";import{Y as y}from"./YAxis-DzW9XyOx.js";import{S as h}from"./Scatter-Bzl99iaa.js";import{E as e}from"./ErrorBar-CrO9ubWm.js";import{T as u}from"./Tooltip-BcRvNnL8.js";import"./preload-helper-Dp1pzeXC.js";import"./RechartsWrapper-Crxvf9tg.js";import"./zIndexSlice-CTZSpi5O.js";import"./resolveDefaultProps-D0MGdvzl.js";import"./get-cmkoey9f.js";import"./redux-toolkit.esm-B_8Wiiux.js";import"./index-PunbISYg.js";import"./index-D0TQYY7T.js";import"./axisSelectors-CReshegT.js";import"./polarAxisSelectors-Bdyzbo77.js";import"./PolarUtils-CTnnDHZv.js";import"./diverging-B-lx83Er.js";import"./index-D5Xihwx6.js";import"./index-BIzYBGV9.js";import"./renderedTicksSlice-aPHagn_p.js";import"./index-CUhLLS6l.js";import"./fillDefinitions-mS04Aa88.js";import"./CartesianChart-CGtpD0iU.js";import"./chartDataContext-C40hO9Gt.js";import"./CategoricalChart-iNKXwlae.js";import"./CartesianAxis-Ci87u8wd.js";import"./Layer-B48BI3jL.js";import"./Text-DA6eptO8.js";import"./ZIndexLayer-v9oHYZtO.js";import"./Label-D5k2RUrt.js";import"./types-a5VdLqQm.js";import"./getClassNameFromUnknown-Jg1grEQN.js";import"./dataEntryStyles-Cpzy94PD.js";import"./activeStyles-BqIozJbk.js";import"./useAnimationId-D6kfLwxh.js";import"./Curve-BGA6gQCq.js";import"./step-C0m9nBVz.js";import"./path-BBMZd4YL.js";import"./tooltipContext-i7S3vXEH.js";import"./Symbols-SIMQor86.js";import"./symbol-DWOeKtWf.js";import"./ActiveShapeUtils-BtWY_F6n.js";import"./ErrorBarContext-mNJu_IuT.js";import"./SetGraphicalItem-BMTnOHVc.js";import"./useEffectiveDataKey-DYSuUzVX.js";import"./useZoomAwareAnimation-DW6r_wDx.js";import"./CSSTransitionAnimate-Y9_qcdeU.js";import"./util-Dxo8gN5i.js";import"./getUniqPayload-Dl987FLv.js";import"./uniqBy-Dw--HoiA.js";import"./iteratee-DmHjcMYQ.js";import"./isArguments-xMFJhV03.js";import"./Cross-DfdwVD5k.js";import"./Rectangle-Dvu9_aSz.js";import"./Sector-Dapbp1Sn.js";const Yr={component:p,argTypes:m,docs:{autodocs:!1}},t={render:o=>{const s=[{x:100,y:200,errorY:30,errorX:30},{x:120,y:100,errorY:[500,30],errorX:[200,30]},{x:170,y:300,errorY:[10,20],errorX:20},{x:140,y:250,errorY:30,errorX:20},{x:150,y:400,errorY:[20,300],errorX:30},{x:110,y:280,errorY:40,errorX:40}];return r.createElement(p,{width:400,height:400,margin:{top:20,right:20,bottom:20,left:20},layout:o.layout},r.createElement(d,null),r.createElement(c,{type:"number",dataKey:"x",name:"stature",unit:"cm",allowDataOverflow:o.allowDataOverflow}),r.createElement(y,{type:"number",dataKey:"y",name:"weight",unit:"kg",allowDataOverflow:o.allowDataOverflow}),r.createElement(h,{name:"A school",data:s,fill:"blue"},r.createElement(e,{dataKey:"errorX",width:2,strokeWidth:3,stroke:"green",direction:"x"}),r.createElement(e,{dataKey:"errorY",width:4,strokeWidth:2,stroke:"red",direction:"y"})),r.createElement(u,{cursor:{strokeDasharray:"3 3"}}))},args:l(m),parameters:{controls:{include:["layout","allowDataOverflow"]}}},Ar=["WithErrorBarsAndExtendedDomain"];var a,n,i;t.parameters={...t.parameters,docs:{...(a=t.parameters)==null?void 0:a.docs,source:{originalSource:`{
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
}`,...(i=(n=t.parameters)==null?void 0:n.docs)==null?void 0:i.source}}};export{t as WithErrorBarsAndExtendedDomain,Ar as __namedExportsOrder,Yr as default};
