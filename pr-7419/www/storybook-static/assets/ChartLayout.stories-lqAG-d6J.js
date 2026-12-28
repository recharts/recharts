import{a,n}from"./rolldown-runtime-Dxh6kD9_.js";import{t}from"./react-B-9xuW-m.js";import{Lt as r,S as i,it as e,tt as o,v,w as c,zt as l}from"./zIndexSlice-D8mr-6Ij.js";import{n as u,t as d}from"./ComposedChart-DQ_fjavL.js";import{n as f,t as p}from"./ChartSizeDimensions-C1Xw-z_4.js";function m(){let a=c(),n=i(),t=l(e);return a==null||n==null?null:h.createElement(`svg`,{width:`100%`,height:`100%`,style:{position:`absolute`,top:0,left:0}},h.createElement(`text`,{x:a*.9,y:n*.9,textAnchor:`end`,dominantBaseline:`hanging`,stroke:`black`},`scale: ${t}`))}var h,g,_,s;function y(){return(y=n((()=>{h=a(t()),u(),v(),o(),r(),f(),g={component:d,docs:{autodocs:!1},parameters:{docs:{source:{type:`code`}}}},_={render:a=>h.createElement(`div`,{style:{display:`flex`,height:`100vh`}},h.createElement(`div`,{style:{flex:1,display:`flex`,alignItems:`center`,justifyContent:`center`,position:`relative`},className:`spacer-top`},h.createElement(`div`,{style:{position:`absolute`,height:`100%`,width:`100%`,top:`100px`},className:`spacer-left`},h.createElement(d,a,h.createElement(p,null),h.createElement(m,null))))),args:{width:500,height:500}},s=[`WithAbsolutePositionAndFlexboxParents`],_.parameters={..._.parameters,docs:{..._.parameters?.docs,source:{originalSource:`{
  render: (args: Args) => {
    return <div style={{
      display: 'flex',
      height: '100vh'
    }}>
        <div style={{
        flex: 1,
        display: 'flex',
        alignItems: 'center',
        justifyContent: 'center',
        position: 'relative'
      }} className="spacer-top">
          <div style={{
          position: 'absolute',
          height: '100%',
          width: '100%',
          top: '100px'
        }} className="spacer-left">
            <ComposedChart {...args}>
              <ChartSizeDimensions />
              <ShowScale />
            </ComposedChart>
          </div>
        </div>
      </div>;
  },
  args: {
    width: 500,
    height: 500
  }
}`,..._.parameters?.docs?.source},description:{story:`https://github.com/recharts/recharts/issues/5477`,..._.parameters?.docs?.description}}}})))()}y();export{_ as WithAbsolutePositionAndFlexboxParents,s as __namedExportsOrder,g as default};