import{a as e,n as t}from"./rolldown-runtime-Dxh6kD9_.js";import{t as n}from"./react-Cy3i2hGB.js";import{A as r,j as i}from"./zIndexSlice-CJbRlVJ1.js";import{n as a,t as o}from"./Tooltip-CDTx4W1P.js";import{A as s,C as c,D as l,E as u,M as d,N as f,O as p,P as m,S as h,T as g,_,b as v,j as y,k as b,v as x,w as S,x as C,y as w}from"./diverging-8o__kqJn.js";import{n as T,t as E}from"./Line-L467BfKw.js";import{n as D,t as O}from"./XAxis-Cx-Upl3Z.js";import{n as k,t as A}from"./ComposedChart-DSDWEHpH.js";import{i as j,r as M}from"./Time-DWVY4Kpa.js";function N(e){return m(e)<e?R(e):d(e)<e?z(e):s(e)<e?B(e):p(e)<e?V(e):S(e)<e?u(e)<e?H(e):U(e):h(e)<e?W(e):G(e)}var P,F,I,L,R,z,B,V,H,U,W,G,K,q;function J(){return(J=t((()=>{P=e(n()),_(),w(),l(),b(),y(),c(),f(),g(),C(),M(),k(),T(),i(),D(),a(),F={component:O},I={render:e=>P.createElement(r,{width:`100%`,height:400},P.createElement(A,{data:j,margin:{top:20,right:20,bottom:20,left:20}},P.createElement(O,{dataKey:`x`,...e,domain:[`auto`,`auto`]}),P.createElement(E,{dataKey:`y`}))),args:{data:j}},L={...I,parameters:{controls:{include:[`type`,`scale`,`domain`,`data`]}},argTypes:{scale:{options:[void 0,`auto`,`ordinal`,`time`,`point`,`linear`],control:{type:`radio`}},type:{options:[void 0,`category`,`number`],control:{type:`radio`}}}},R=v(`.%L`),z=v(`:%S`),B=v(`%I:%M`),V=v(`%I %p`),H=v(`%a %d`),U=v(`%b %d`),W=v(`%B`),G=v(`%Y`),K={...I,render:e=>{let t=e.data.map(e=>e.x).map(e=>e.valueOf()),n=x().domain([Math.min(...t),Math.max(...t)]).nice(),i={domain:n.domain().map(e=>e.valueOf()),scale:n,type:`number`,ticks:n.ticks(5).map(e=>e.valueOf()),tickFormatter:N};return P.createElement(r,{width:`100%`,height:400},P.createElement(A,{data:j,margin:{top:20,right:20,bottom:20,left:20}},P.createElement(O,{dataKey:`x`,...e,...i}),P.createElement(E,{dataKey:`y`}),P.createElement(o,null)))},parameters:{controls:{include:[`data`]}}},q=[`DefaultBehaviour`,`WithD3Scale`],L.parameters={...L.parameters,docs:{...L.parameters?.docs,source:{originalSource:`{
  ...StoryTemplate,
  parameters: {
    controls: {
      include: ['type', 'scale', 'domain', 'data']
    }
  },
  argTypes: {
    scale: {
      options: [undefined, 'auto', 'ordinal', 'time', 'point', 'linear'],
      control: {
        type: 'radio'
      }
    },
    type: {
      options: [undefined, 'category', 'number'],
      control: {
        type: 'radio'
      }
    }
  }
}`,...L.parameters?.docs?.source}}},K.parameters={...K.parameters,docs:{...K.parameters?.docs,source:{originalSource:`{
  ...StoryTemplate,
  render: (args: Args) => {
    const timeValues = args.data.map(row => row.x);
    // The d3 scaleTime domain requires numeric values
    const numericValues = timeValues.map(time => time.valueOf());
    // With .nice() we extend the domain nicely.
    const timeScale = scaleTime().domain([Math.min(...numericValues), Math.max(...numericValues)]).nice();
    const xAxisArgs: XAxisProps = {
      domain: timeScale.domain().map(date => date.valueOf()),
      // @ts-expect-error we need to wrap the d3 scales in unified interface
      scale: timeScale,
      type: 'number',
      ticks: timeScale.ticks(5).map(date => date.valueOf()),
      tickFormatter: multiFormat
    };
    return <ResponsiveContainer width="100%" height={400}>
        <ComposedChart data={timeData} margin={{
        top: 20,
        right: 20,
        bottom: 20,
        left: 20
      }}>
          <XAxis dataKey="x" {...args} {...xAxisArgs} />
          <Line dataKey="y" />
          <Tooltip />
        </ComposedChart>
      </ResponsiveContainer>;
  },
  parameters: {
    controls: {
      include: ['data']
    }
  }
}`,...K.parameters?.docs?.source}}}})))()}J();export{L as DefaultBehaviour,K as WithD3Scale,q as __namedExportsOrder,F as default};