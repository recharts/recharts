import{R as e}from"./iframe-DY0cab1n.js";import{u as c,a as h,d,r as u}from"./zIndexSlice-u6wS7RoV.js";import{C as g}from"./ChartSizeDimensions-JTJdvskp.js";import{C as p}from"./ComposedChart-CYXTAunr.js";import"./preload-helper-Dp1pzeXC.js";import"./resolveDefaultProps-CxsggmJ9.js";import"./get-DkFe6FfX.js";import"./redux-toolkit.esm-dKkD9Z5R.js";import"./index-DOFGIufZ.js";import"./index-3hk24qS7.js";import"./RechartsWrapper-CAIaUiJ6.js";import"./axisSelectors-BlqDqP4K.js";import"./viewport-BD9dW03t.js";import"./PolarUtils-CTnnDHZv.js";import"./diverging-Dlnc71xB.js";import"./index-DJvkqKrB.js";import"./index-R6Nxc9Ds.js";import"./renderedTicksSlice-D-RW7Qgb.js";import"./index-C2_wYHP0.js";import"./fillDefinitions-lGOyA7Ua.js";import"./CartesianChart-7dLs5XKn.js";import"./chartDataContext-BhIvk1Uz.js";import"./CategoricalChart-CVjvgKoX.js";function f(){const r=c(),s=h(),m=d(u);return r==null||s==null?null:e.createElement("svg",{width:"100%",height:"100%",style:{position:"absolute",top:0,left:0}},e.createElement("text",{x:r*.9,y:s*.9,textAnchor:"end",dominantBaseline:"hanging",stroke:"black"},`scale: ${m}`))}const O={component:p,docs:{autodocs:!1},parameters:{docs:{source:{type:"code"}}}},t={render:r=>e.createElement("div",{style:{display:"flex",height:"100vh"}},e.createElement("div",{style:{flex:1,display:"flex",alignItems:"center",justifyContent:"center",position:"relative"},className:"spacer-top"},e.createElement("div",{style:{position:"absolute",height:"100%",width:"100%",top:"100px"},className:"spacer-left"},e.createElement(p,{...r},e.createElement(g,null),e.createElement(f,null))))),args:{width:500,height:500}},$=["WithAbsolutePositionAndFlexboxParents"];var o,n,i,a,l;t.parameters={...t.parameters,docs:{...(o=t.parameters)==null?void 0:o.docs,source:{originalSource:`{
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
}`,...(i=(n=t.parameters)==null?void 0:n.docs)==null?void 0:i.source},description:{story:"https://github.com/recharts/recharts/issues/5477",...(l=(a=t.parameters)==null?void 0:a.docs)==null?void 0:l.description}}};export{t as WithAbsolutePositionAndFlexboxParents,$ as __namedExportsOrder,O as default};
