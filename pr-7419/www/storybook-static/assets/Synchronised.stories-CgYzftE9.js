import{a as e,n as t}from"./rolldown-runtime-Dxh6kD9_.js";import{t as n}from"./react-Cy3i2hGB.js";import{A as r,j as i}from"./zIndexSlice-CJbRlVJ1.js";import{n as a,t as o}from"./Radar-ClR-jSuc.js";import{n as ee,t as s}from"./PolarRadiusAxis-CyeOi67i.js";import{n as c,t as l}from"./Tooltip-CDTx4W1P.js";import{n as u,t as d}from"./PolarGrid-DiFiOrZ_.js";import{n as te,t as f}from"./PolarAngleAxis-DSxLSd0k.js";import{i as ne,n as re,r as ie,t as ae}from"./PieChart-CNz5S73t.js";import{n as oe,t as se}from"./RadialBar-CnG12yJA.js";import{n as p,t as m}from"./Brush-CbaN-qXn.js";import{n as ce,t as h}from"./CartesianGrid-DSaogkQt.js";import{n as g,t as _}from"./Line-L467BfKw.js";import{n as v,t as y}from"./Area-Cff5_HNW.js";import{n as b,t as le}from"./Bar-D4KQiqCy.js";import{n as ue,t as x}from"./XAxis-Cx-Upl3Z.js";import{n as de,t as S}from"./YAxis-D1QbGgk1.js";import{n as fe,t as C}from"./LineChart-Cmp9unZT.js";import{n as w,t as T}from"./BarChart-BmUxxh_l.js";import{n as E,t as D}from"./RadarChart-6UEgPAhR.js";import{n as O,t as k}from"./AreaChart-jUtSD7xK.js";import{n as A,t as j}from"./RadialBarChart-CLLsqg3I.js";import{n as M,t as N}from"./_data-JcblvGWm.js";function P(e,t){return[...e.slice(t),...e.slice(0,t)]}var F,I,L,R,z,B,V,H,U,W,G,K,q,J,Y,X,Z,Q;function $(){return($=t((()=>{F=e(n()),v(),O(),b(),w(),p(),ce(),g(),fe(),ne(),re(),te(),u(),ee(),a(),E(),oe(),A(),i(),c(),ue(),de(),M(),I={syncId:{control:`text`},syncMethod:{control:{type:`radio`},options:[`index`,`value`,`custom`],mapping:{custom:function(e,t){return(t.activeTooltipIndex+1)%e.length}}}},L={argTypes:I,component:C,decorators:[]},R=N,z=P(R,1),B=P(R,2),V=P(R,3),H=P(R,4),U=P(R,5),W=`#82ca9d`,G=`#8884d8`,K=`#2c5097`,q=`#d71e1e`,J=`#ff7300`,Y=`#dd4a98`,X={render:e=>F.createElement(F.Fragment,null,F.createElement(r,{width:`100%`,height:200},F.createElement(k,{width:500,height:200,data:R,...e,margin:{top:10,right:30,left:0,bottom:0}},F.createElement(h,{strokeDasharray:`3 3`}),F.createElement(x,{dataKey:`name`}),F.createElement(S,null),F.createElement(y,{type:`monotone`,dataKey:`uv`,stroke:W,fill:W}),F.createElement(m,null),F.createElement(l,null))),F.createElement(r,{width:`100%`,height:200},F.createElement(T,{width:500,height:200,data:z,...e,margin:{top:10,right:30,left:0,bottom:0}},F.createElement(h,{strokeDasharray:`3 3`}),F.createElement(x,{dataKey:`name`}),F.createElement(S,null),F.createElement(l,null),F.createElement(le,{dataKey:`pv`,stroke:G,fill:G}),F.createElement(m,null))),F.createElement(`p`,null,`Maybe some other content`),F.createElement(r,{width:`100%`,height:200},F.createElement(C,{width:500,height:200,data:B,...e,margin:{top:10,right:30,left:0,bottom:0}},F.createElement(h,{strokeDasharray:`3 3`}),F.createElement(x,{dataKey:`name`}),F.createElement(S,null),F.createElement(_,{type:`monotone`,dataKey:`uv`,stroke:K,fill:K}),F.createElement(m,null),F.createElement(l,null))),F.createElement(r,{width:`100%`,height:200},F.createElement(ae,{width:500,height:200,...e,margin:{top:10,right:30,left:0,bottom:0}},F.createElement(ie,{data:V,dataKey:`pv`,fill:q}),F.createElement(l,null))),F.createElement(r,{width:`100%`,height:200},F.createElement(D,{width:500,height:200,data:H,...e,margin:{top:10,right:30,left:0,bottom:0}},F.createElement(d,{strokeDasharray:`3 3`}),F.createElement(s,{dataKey:`uv`,type:`number`}),F.createElement(f,{dataKey:`name`,type:`category`}),F.createElement(o,{dataKey:`uv`,stroke:J,fill:J}),F.createElement(l,null))),F.createElement(r,{width:`100%`,height:200},F.createElement(j,{width:500,height:200,data:U,...e,margin:{top:10,right:30,left:0,bottom:0}},F.createElement(d,{strokeDasharray:`3 3`}),F.createElement(s,{dataKey:`name`,type:`category`}),F.createElement(f,{dataKey:`pv`,type:`number`}),F.createElement(se,{dataKey:`pv`,stroke:Y,fill:Y}),F.createElement(l,null)))),args:{syncMethod:`index`,syncId:`my-sync-id`}},Z={render:e=>{let t=[{name:`Series 1`,data:[{x:0,y:0},{x:1,y:1},{x:2,y:2}]}],n=[{name:`Series 1`,data:[{x:1,y:0},{x:2,y:1},{x:3,y:2}]}];return F.createElement(F.Fragment,null,F.createElement(C,{...e,width:500,height:300},F.createElement(x,{dataKey:`x`,type:`number`,domain:[0,3]}),F.createElement(S,{dataKey:`y`}),F.createElement(l,{cursor:{stroke:`red`}}),t.map(e=>F.createElement(_,{dataKey:`y`,data:e.data,name:e.name,key:e.name}))),F.createElement(C,{...e,width:500,height:300},F.createElement(x,{dataKey:`x`,type:`number`,domain:[0,3]}),F.createElement(S,{dataKey:`y`}),F.createElement(l,{cursor:{stroke:`red`,strokeWidth:`5px`}}),n.map(e=>F.createElement(_,{dataKey:`y`,data:e.data,name:e.name,key:e.name})),F.createElement(m,null)))},args:{syncMethod:`index`,syncId:`my-sync-id`}},Q=[`Synchronised`,`SynchronisedWithDataOnItem`],X.parameters={...X.parameters,docs:{...X.parameters?.docs,source:{originalSource:`{
  render: (args: Args) => {
    return <>
        <ResponsiveContainer width="100%" height={200}>
          <AreaChart width={500} height={200} data={data1} {...args} margin={{
          top: 10,
          right: 30,
          left: 0,
          bottom: 0
        }}>
            <CartesianGrid strokeDasharray="3 3" />
            <XAxis dataKey="name" />
            <YAxis />
            <Area type="monotone" dataKey="uv" stroke={green} fill={green} />
            <Brush />
            <Tooltip />
          </AreaChart>
        </ResponsiveContainer>

        <ResponsiveContainer width="100%" height={200}>
          <BarChart width={500} height={200} data={data2} {...args} margin={{
          top: 10,
          right: 30,
          left: 0,
          bottom: 0
        }}>
            <CartesianGrid strokeDasharray="3 3" />
            <XAxis dataKey="name" />
            <YAxis />
            <Tooltip />
            <Bar dataKey="pv" stroke={purple} fill={purple} />
            <Brush />
          </BarChart>
        </ResponsiveContainer>
        <p>Maybe some other content</p>

        <ResponsiveContainer width="100%" height={200}>
          <LineChart width={500} height={200} data={data3} {...args} margin={{
          top: 10,
          right: 30,
          left: 0,
          bottom: 0
        }}>
            <CartesianGrid strokeDasharray="3 3" />
            <XAxis dataKey="name" />
            <YAxis />
            <Line type="monotone" dataKey="uv" stroke={blue} fill={blue} />
            <Brush />
            <Tooltip />
          </LineChart>
        </ResponsiveContainer>

        <ResponsiveContainer width="100%" height={200}>
          <PieChart width={500} height={200} {...args} margin={{
          top: 10,
          right: 30,
          left: 0,
          bottom: 0
        }}>
            <Pie data={data4} dataKey="pv" fill={red} />
            <Tooltip />
          </PieChart>
        </ResponsiveContainer>

        <ResponsiveContainer width="100%" height={200}>
          <RadarChart width={500} height={200} data={data5} {...args} margin={{
          top: 10,
          right: 30,
          left: 0,
          bottom: 0
        }}>
            <PolarGrid strokeDasharray="3 3" />
            <PolarRadiusAxis dataKey="uv" type="number" />
            <PolarAngleAxis dataKey="name" type="category" />
            <Radar dataKey="uv" stroke={orange} fill={orange} />
            <Tooltip />
          </RadarChart>
        </ResponsiveContainer>

        <ResponsiveContainer width="100%" height={200}>
          <RadialBarChart width={500} height={200} data={data6} {...args} margin={{
          top: 10,
          right: 30,
          left: 0,
          bottom: 0
        }}>
            <PolarGrid strokeDasharray="3 3" />
            <PolarRadiusAxis dataKey="name" type="category" />
            <PolarAngleAxis dataKey="pv" type="number" />
            <RadialBar dataKey="pv" stroke={pink} fill={pink} />
            <Tooltip />
          </RadialBarChart>
        </ResponsiveContainer>
      </>;
  },
  args: {
    syncMethod: 'index',
    syncId: 'my-sync-id'
  }
}`,...X.parameters?.docs?.source}}},Z.parameters={...Z.parameters,docs:{...Z.parameters?.docs,source:{originalSource:`{
  render: (args: Args) => {
    const series = [{
      name: 'Series 1',
      data: [{
        x: 0,
        y: 0
      }, {
        x: 1,
        y: 1
      }, {
        x: 2,
        y: 2
      }]
    }];
    const series2 = [{
      name: 'Series 1',
      data: [{
        x: 1,
        y: 0
      }, {
        x: 2,
        y: 1
      }, {
        x: 3,
        y: 2
      }]
    }];
    return <>
        <LineChart {...args} width={500} height={300}>
          <XAxis dataKey="x" type="number" domain={[0, 3]} />
          <YAxis dataKey="y" />
          <Tooltip cursor={{
          stroke: 'red'
        }} />
          {series.map(s => <Line dataKey="y" data={s.data} name={s.name} key={s.name} />)}
        </LineChart>
        <LineChart {...args} width={500} height={300}>
          <XAxis dataKey="x" type="number" domain={[0, 3]} />
          <YAxis dataKey="y" />
          <Tooltip cursor={{
          stroke: 'red',
          strokeWidth: '5px'
        }} />
          {series2.map(s => <Line dataKey="y" data={s.data} name={s.name} key={s.name} />)}
          <Brush />
        </LineChart>
      </>;
  },
  args: {
    syncMethod: 'index',
    syncId: 'my-sync-id'
  }
}`,...Z.parameters?.docs?.source}}}})))()}$();export{X as Synchronised,Z as SynchronisedWithDataOnItem,Q as __namedExportsOrder,L as default};