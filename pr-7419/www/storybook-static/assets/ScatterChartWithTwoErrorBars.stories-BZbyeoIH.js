import{a,n}from"./rolldown-runtime-Dxh6kD9_.js";import{t}from"./react-B-9xuW-m.js";import{n as r,t as i}from"./Tooltip--Obfbny1.js";import{n as e,t as o}from"./CartesianGrid-BhP-akBb.js";import{n as s,t as c}from"./Scatter-olMZ-U8h.js";import{n as l,t as u}from"./XAxis-D6N-L2CK.js";import{n as d,t as f}from"./YAxis-0R5m2stv.js";import{n as p,t as m}from"./ErrorBar-BXX9mIp8.js";import{n as h,t as g}from"./ScatterChart-Ca_wShvy.js";import{n as _,t as v}from"./utils-CM7sTEwt.js";import{n as y,t as b}from"./ScatterChartArgs-c5pJ3hO1.js";var x,S,C,w;function T(){return(T=n((()=>{x=a(t()),h(),e(),l(),d(),r(),s(),p(),_(),y(),S={component:g,argTypes:b,docs:{autodocs:!1}},C={render:a=>x.createElement(g,{width:400,height:400,margin:{top:20,right:20,bottom:20,left:20},layout:a.layout},x.createElement(o,null),x.createElement(u,{type:`number`,dataKey:`x`,name:`stature`,unit:`cm`,allowDataOverflow:a.allowDataOverflow}),x.createElement(f,{type:`number`,dataKey:`y`,name:`weight`,unit:`kg`,allowDataOverflow:a.allowDataOverflow}),x.createElement(c,{name:`A school`,data:[{x:100,y:200,errorY:30,errorX:30},{x:120,y:100,errorY:[500,30],errorX:[200,30]},{x:170,y:300,errorY:[10,20],errorX:20},{x:140,y:250,errorY:30,errorX:20},{x:150,y:400,errorY:[20,300],errorX:30},{x:110,y:280,errorY:40,errorX:40}],fill:`blue`},x.createElement(m,{dataKey:`errorX`,width:2,strokeWidth:3,stroke:`green`,direction:`x`}),x.createElement(m,{dataKey:`errorY`,width:4,strokeWidth:2,stroke:`red`,direction:`y`})),x.createElement(i,{cursor:{strokeDasharray:`3 3`}})),args:v(b),parameters:{controls:{include:[`layout`,`allowDataOverflow`]}}},w=[`WithErrorBarsAndExtendedDomain`],C.parameters={...C.parameters,docs:{...C.parameters?.docs,source:{originalSource:`{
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
}`,...C.parameters?.docs?.source}}}})))()}T();export{C as WithErrorBarsAndExtendedDomain,w as __namedExportsOrder,S as default};