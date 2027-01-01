import{a,n}from"./rolldown-runtime-Dxh6kD9_.js";import{t}from"./react-B-9xuW-m.js";import{A as u,j as i}from"./zIndexSlice-Bm3BSw0t.js";import{n as e,t as o}from"./Area-DzcO4Yd7.js";import{n as s,t as c}from"./ComposedChart-CzCHVd2z.js";import{n as l,r}from"./Coordinate-BiCN000O.js";var d,f,p,m,h,g,_;function v(){return(v=n((()=>{d=a(t()),s(),e(),i(),r(),f={title:`Examples/cartesian/Area/Customised Label`},[p,m]=[600,300],h=a=>{let{index:n,x:t,y:u}=a;return d.createElement(`text`,{key:n,x:t,y:u,className:`customized-label`},`${t}, ${u}`)},g={render:()=>d.createElement(u,{width:`100%`,height:m},d.createElement(c,{width:p,height:m,margin:{top:20,right:20,bottom:20,left:20},data:l},d.createElement(o,{dataKey:`y`,isAnimationActive:!1,label:h})))},_=[`CustomizedLabel`],g.parameters={...g.parameters,docs:{...g.parameters?.docs,source:{originalSource:`{
  render: () => {
    return <ResponsiveContainer width="100%" height={surfaceHeight}>
        <ComposedChart width={surfaceWidth} height={surfaceHeight} margin={{
        top: 20,
        right: 20,
        bottom: 20,
        left: 20
      }} data={coordinateWithValueData}>
          <Area dataKey="y" isAnimationActive={false} label={renderLabel} />
        </ComposedChart>
      </ResponsiveContainer>;
  }
}`,...g.parameters?.docs?.source}}}})))()}v();export{g as CustomizedLabel,_ as __namedExportsOrder,f as default};