import{R as r}from"./iframe-BMava3DE.js";import{g as l}from"./utils-ePvtT4un.js";import{S as m}from"./ScatterChartArgs-BempXs4y.js";import{S as s}from"./ScatterChart-D4ChWewY.js";import{C as d}from"./CartesianGrid-d7v29jH1.js";import{X as c}from"./XAxis-ByXclSB-.js";import{Y as y}from"./YAxis-zPLuZUNH.js";import{S as h}from"./Scatter-Djx4Re33.js";import{E as e}from"./ErrorBar-CiCib6Mp.js";import{T as u}from"./Tooltip-C_kdUcb8.js";import"./preload-helper-Dp1pzeXC.js";import"./RechartsWrapper-Dmivv9eX.js";import"./zIndexSlice-CApKp078.js";import"./resolveDefaultProps-4fyMmEhK.js";import"./get-DkFe6FfX.js";import"./redux-toolkit.esm-BKApAzqy.js";import"./index-Dosbcytq.js";import"./index-ZmR1rOs6.js";import"./axisSelectors-pTfBsWlI.js";import"./polarAxisSelectors-CkkTN-Em.js";import"./PolarUtils-CTnnDHZv.js";import"./diverging-DjXyNMUD.js";import"./index-Gpgm8KG0.js";import"./index-COTgvlHN.js";import"./renderedTicksSlice-DzORy50D.js";import"./index-BZeoE-2F.js";import"./fillDefinitions-CiSF6uK4.js";import"./CartesianChart-Cl8Etp44.js";import"./chartDataContext-BozKVY4l.js";import"./CategoricalChart-nUPLIK49.js";import"./CartesianAxis-DDhg9nJ3.js";import"./tags-1ets24TJ.js";import"./Layer-DmWs44o6.js";import"./Text-bnbASbOY.js";import"./ZIndexLayer-7_ZkvGgu.js";import"./Label-CpRH5H92.js";import"./types-6Q69U2CS.js";import"./getClassNameFromUnknown-Jg1grEQN.js";import"./dataEntryStyles-00TcN170.js";import"./activeStyles-CvGFeNc-.js";import"./useAnimationId-DSBBnBTb.js";import"./Curve-CPLHqkPW.js";import"./step-BOm4Z1hj.js";import"./path-BBMZd4YL.js";import"./tooltipContext-BCQIBzj2.js";import"./Symbols-DxQx_7BC.js";import"./symbol-D59aXtWK.js";import"./ActiveShapeUtils-DWsyoTGP.js";import"./ErrorBarContext-BkmMld2w.js";import"./SetGraphicalItem-BCUwGc3b.js";import"./useEffectiveDataKey-CVrdhLZG.js";import"./CSSTransitionAnimate-eBwr45hm.js";import"./util-Dxo8gN5i.js";import"./getUniqPayload-Cp6Jdj9a.js";import"./uniqBy-DEckz2wg.js";import"./Cross-n8PC1Btr.js";import"./Rectangle-CwzM5MV_.js";import"./Sector-DcqTiFxS.js";const Er={component:s,argTypes:m,docs:{autodocs:!1}},t={render:o=>{const p=[{x:100,y:200,errorY:30,errorX:30},{x:120,y:100,errorY:[500,30],errorX:[200,30]},{x:170,y:300,errorY:[10,20],errorX:20},{x:140,y:250,errorY:30,errorX:20},{x:150,y:400,errorY:[20,300],errorX:30},{x:110,y:280,errorY:40,errorX:40}];return r.createElement(s,{width:400,height:400,margin:{top:20,right:20,bottom:20,left:20},layout:o.layout},r.createElement(d,null),r.createElement(c,{type:"number",dataKey:"x",name:"stature",unit:"cm",allowDataOverflow:o.allowDataOverflow}),r.createElement(y,{type:"number",dataKey:"y",name:"weight",unit:"kg",allowDataOverflow:o.allowDataOverflow}),r.createElement(h,{name:"A school",data:p,fill:"blue"},r.createElement(e,{dataKey:"errorX",width:2,strokeWidth:3,stroke:"green",direction:"x"}),r.createElement(e,{dataKey:"errorY",width:4,strokeWidth:2,stroke:"red",direction:"y"})),r.createElement(u,{cursor:{strokeDasharray:"3 3"}}))},args:l(m),parameters:{controls:{include:["layout","allowDataOverflow"]}}},Xr=["WithErrorBarsAndExtendedDomain"];var a,n,i;t.parameters={...t.parameters,docs:{...(a=t.parameters)==null?void 0:a.docs,source:{originalSource:`{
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
}`,...(i=(n=t.parameters)==null?void 0:n.docs)==null?void 0:i.source}}};export{t as WithErrorBarsAndExtendedDomain,Xr as __namedExportsOrder,Er as default};
