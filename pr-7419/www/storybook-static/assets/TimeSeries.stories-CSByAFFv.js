import{a as e,n}from"./rolldown-runtime-Dxh6kD9_.js";import{t}from"./react-B-9xuW-m.js";import{A,j}from"./zIndexSlice-V8uPcAtV.js";import{n as a,t as o}from"./Tooltip-kRDfJPAr.js";import{A as s,C,D,E,M,N,O,P,S,T,_,b,j as h,k,v,w,x,y}from"./diverging-CdhPEqox.js";import{n as g,t as u}from"./Line-k6hEOD-1.js";import{n as l,t as p}from"./XAxis-DZviH18s.js";import{n as c,t as d}from"./ComposedChart-Dvy305F7.js";import{i,r}from"./Time---CIWj0h.js";function f(e){return P(e)<e?R(e):M(e)<e?z(e):s(e)<e?B(e):O(e)<e?V(e):w(e)<e?E(e)<e?H(e):U(e):S(e)<e?W(e):G(e)}var m,F,I,L,R,z,B,V,H,U,W,G,K,q;function J(){return(J=n((()=>{m=e(t()),_(),y(),D(),k(),h(),C(),N(),T(),x(),r(),c(),g(),j(),l(),a(),F={component:p},I={render:e=>m.createElement(A,{width:`100%`,height:400},m.createElement(d,{data:i,margin:{top:20,right:20,bottom:20,left:20}},m.createElement(p,{dataKey:`x`,...e,domain:[`auto`,`auto`]}),m.createElement(u,{dataKey:`y`}))),args:{data:i}},L={...I,parameters:{controls:{include:[`type`,`scale`,`domain`,`data`]}},argTypes:{scale:{options:[void 0,`auto`,`ordinal`,`time`,`point`,`linear`],control:{type:`radio`}},type:{options:[void 0,`category`,`number`],control:{type:`radio`}}}},R=b(`.%L`),z=b(`:%S`),B=b(`%I:%M`),V=b(`%I %p`),H=b(`%a %d`),U=b(`%b %d`),W=b(`%B`),G=b(`%Y`),K={...I,render:e=>{let n=e.data.map(e=>e.x).map(e=>e.valueOf()),t=v().domain([Math.min(...n),Math.max(...n)]).nice(),j={domain:t.domain().map(e=>e.valueOf()),scale:t,type:`number`,ticks:t.ticks(5).map(e=>e.valueOf()),tickFormatter:f};return m.createElement(A,{width:`100%`,height:400},m.createElement(d,{data:i,margin:{top:20,right:20,bottom:20,left:20}},m.createElement(p,{dataKey:`x`,...e,...j}),m.createElement(u,{dataKey:`y`}),m.createElement(o,null)))},parameters:{controls:{include:[`data`]}}},q=[`DefaultBehaviour`,`WithD3Scale`],L.parameters={...L.parameters,docs:{...L.parameters?.docs,source:{originalSource:`{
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