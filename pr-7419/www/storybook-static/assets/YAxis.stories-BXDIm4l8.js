import{a,n}from"./rolldown-runtime-Dxh6kD9_.js";import{t}from"./react-B-9xuW-m.js";import{A,j}from"./zIndexSlice-Bm3BSw0t.js";import{n as e,t as o}from"./Legend-B6dYoByx.js";import{n as s,t as c}from"./Tooltip-2bjvc4H_.js";import{n as l,t as u}from"./CartesianGrid-CiDPVEDM.js";import{n as d,t as f}from"./Line-DnYK2kDr.js";import{n as p,t as m}from"./XAxis-CANJY_Q2.js";import{n as h,t as g}from"./YAxis-0r-0YOTG.js";import{n as _,t as v}from"./LineChart-BwVE4ZRU.js";import{n as y,r}from"./Coordinate-BiCN000O.js";import{n as x,t as S}from"./utils-CM7sTEwt.js";import{n as C,t as w}from"./YAxisArgs-xsDt9_Xm.js";var T,E,D,O,k,b,i;function M(){return(M=n((()=>{T=a(t()),l(),e(),d(),_(),j(),s(),p(),h(),r(),x(),C(),E={component:g,argTypes:w},D=a=>{if(a===`auto`||typeof a==`number`)return a;let n=parseInt(a,10);return Number.isNaN(n)?120:n},O={render:a=>{let n=D(a.width);return T.createElement(A,{width:`100%`,height:500},T.createElement(v,{width:600,height:300,data:y},T.createElement(u,{strokeDasharray:`3 3`}),T.createElement(m,null),T.createElement(g,{...a,width:n}),T.createElement(o,null),T.createElement(f,{dataKey:`y`}),T.createElement(c,null)))},args:{...S(w),dataKey:`pv`,domain:[0,300],type:`number`,allowDataOverflow:!0,tickMargin:20,angle:45,width:`120`,label:{value:`The Axis Label`,position:`center`,angle:90}}},k=a=>{let{x:n,y:t,payload:A,padding:j}=a;return T.createElement(`g`,{transform:`translate(${n},${t})`},T.createElement(`text`,{x:0,y:0,dy:5,textAnchor:`end`,fill:`#666`,fontSize:`12`},A.value),j&&typeof j==`object`&&`top`in j&&T.createElement(`text`,{x:-5,y:0,dy:5,textAnchor:`end`,fill:`#e74c3c`,fontSize:`8`},`T:`,j.top,` B:`,j.bottom),j&&typeof j==`object`&&`top`in j&&j.top>10&&T.createElement(`circle`,{cx:-30,cy:0,r:3,fill:`#e74c3c`,opacity:.7}),j&&typeof j==`string`&&T.createElement(`text`,{x:-5,y:0,dy:15,textAnchor:`end`,fill:`#e74c3c`,fontSize:`8`},j))},b={render:a=>T.createElement(A,{width:`100%`,height:500},T.createElement(v,{data:[{category:`Product A`,value:400,target:450},{category:`Product B`,value:300,target:350},{category:`Product C`,value:200,target:250},{category:`Product D`,value:278,target:300},{category:`Product E`,value:189,target:220}]},T.createElement(u,{strokeDasharray:`3 3`}),T.createElement(m,{dataKey:`category`}),T.createElement(g,{...a,tick:T.createElement(k,null),width:100}),T.createElement(f,{type:`monotone`,dataKey:`value`,stroke:`#3498db`,name:`Actual`}),T.createElement(f,{type:`monotone`,dataKey:`target`,stroke:`#e74c3c`,strokeDasharray:`5 5`,name:`Target`}),T.createElement(c,null),T.createElement(o,null))),args:{...S(w),padding:{top:25,bottom:35},width:100,tickMargin:10}},i=[`API`,`YAxisCustomTickWithPadding`],O.parameters={...O.parameters,docs:{...O.parameters?.docs,source:{originalSource:`{
  render: (args: Args) => {
    const width = getWidth(args.width);
    return <ResponsiveContainer width="100%" height={500}>
        <LineChart width={600} height={300} data={coordinateWithValueData}>
          <CartesianGrid strokeDasharray="3 3" />
          <XAxis />
          <YAxis {...args} width={width} />
          <Legend />
          <Line dataKey="y" />
          <Tooltip />
        </LineChart>
      </ResponsiveContainer>;
  },
  args: {
    ...getStoryArgsFromArgsTypesObject(YAxisArgs),
    dataKey: 'pv',
    domain: [0, 300],
    type: 'number',
    allowDataOverflow: true,
    tickMargin: 20,
    angle: 45,
    width: '120',
    label: {
      value: 'The Axis Label',
      position: 'center',
      angle: 90
    }
  }
}`,...O.parameters?.docs?.source}}},b.parameters={...b.parameters,docs:{...b.parameters?.docs,source:{originalSource:`{
  render: (args: Args) => {
    const sampleData = [{
      category: 'Product A',
      value: 400,
      target: 450
    }, {
      category: 'Product B',
      value: 300,
      target: 350
    }, {
      category: 'Product C',
      value: 200,
      target: 250
    }, {
      category: 'Product D',
      value: 278,
      target: 300
    }, {
      category: 'Product E',
      value: 189,
      target: 220
    }];
    return <ResponsiveContainer width="100%" height={500}>
        <LineChart data={sampleData}>
          <CartesianGrid strokeDasharray="3 3" />
          <XAxis dataKey="category" />
          <YAxis {...args} tick={<CustomYAxisTickWithPadding />} width={100} />
          <Line type="monotone" dataKey="value" stroke="#3498db" name="Actual" />
          <Line type="monotone" dataKey="target" stroke="#e74c3c" strokeDasharray="5 5" name="Target" />
          <Tooltip />
          <Legend />
        </LineChart>
      </ResponsiveContainer>;
  },
  args: {
    ...getStoryArgsFromArgsTypesObject(YAxisArgs),
    padding: {
      top: 25,
      bottom: 35
    },
    width: 100,
    tickMargin: 10
  }
}`,...b.parameters?.docs?.source}}}})))()}M();export{O as API,b as YAxisCustomTickWithPadding,i as __namedExportsOrder,E as default};