import{R as t}from"./iframe-BYw1vQXE.js";import{g as y}from"./utils-ePvtT4un.js";import{Y as m}from"./YAxisArgs-I2w3cHIn.js";import{Y as s}from"./YAxis-Bh1-84hh.js";import{R as h}from"./zIndexSlice-BiuY3UCH.js";import{L as A}from"./LineChart-BB1UbZAP.js";import{c as w}from"./Coordinate-geWwP0Ct.js";import{C as x}from"./CartesianGrid-DNM-mH1I.js";import{X as f}from"./XAxis-DvaNBfvP.js";import{L as E}from"./Legend-DKf4yICa.js";import{L as i}from"./Line-CGtS-KQK.js";import{T as v}from"./Tooltip-BLw4o4nO.js";import"./preload-helper-Dp1pzeXC.js";import"./resolveDefaultProps-C2Iii6Xr.js";import"./get-CjriyByo.js";import"./Label-CaQT8rnQ.js";import"./Text-DNo-lGGk.js";import"./ZIndexLayer-C19kR_lf.js";import"./index-DPRN1u_1.js";import"./index-DDqXG5RE.js";import"./PolarUtils-CTnnDHZv.js";import"./polarAxisSelectors-B9oF3Mov.js";import"./redux-toolkit.esm-uo27zjqU.js";import"./axisSelectors-YWnrHoUe.js";import"./diverging-CwzVd2il.js";import"./CartesianAxis-CeaxSTqW.js";import"./Layer-CYxANzaP.js";import"./types--0kwafPt.js";import"./getClassNameFromUnknown-Jg1grEQN.js";import"./renderedTicksSlice-DbQlfvxb.js";import"./index-BVT4pf0j.js";import"./index-C0OyPTz2.js";import"./isBuffer-AZzsDYE7.js";import"./RechartsWrapper-CBQAwB35.js";import"./index-BZxXaJzV.js";import"./fillDefinitions-C-EPq_FB.js";import"./CartesianChart-DDMlKWLO.js";import"./chartDataContext-B-Ycm7Px.js";import"./CategoricalChart-BIDPcgSM.js";import"./Symbols-CQAYP1ur.js";import"./symbol-D9IRPnlK.js";import"./path-BBMZd4YL.js";import"./getUniqPayload-CIteND0-.js";import"./uniqBy-DcQps1l7.js";import"./iteratee-ODMOedLN.js";import"./isArguments-yB-y1yaH.js";import"./getRadiusAndStrokeWidthFromDot-BQ0YjJ5K.js";import"./Curve-BSF928yP.js";import"./step-BISYuuTh.js";import"./useZoomAwareAnimation-x35nlkqy.js";import"./dataEntryStyles-CuFbejt8.js";import"./ActivePoints-CGChLvTM.js";import"./Dot-CI2LWbl8.js";import"./activeStyles-COisyOAW.js";import"./useAnimationId-Bx_BE1g1.js";import"./ErrorBarContext-iBXzlKYg.js";import"./SetGraphicalItem-CKRf7jAC.js";import"./ActiveShapeUtils-DPKHGza7.js";import"./useEffectiveDataKey-peqDNkXf.js";import"./Cross-B9ab-baO.js";import"./Rectangle-bm7EZpPL.js";import"./util-Dxo8gN5i.js";import"./Sector-BRzYESet.js";const jt={component:s,argTypes:m},b=r=>{if(r==="auto"||typeof r=="number")return r;const a=parseInt(r,10);return Number.isNaN(a)?120:a},o={render:r=>{const a=b(r.width);return t.createElement(h,{width:"100%",height:500},t.createElement(A,{width:600,height:300,data:w},t.createElement(x,{strokeDasharray:"3 3"}),t.createElement(f,null),t.createElement(s,{...r,width:a}),t.createElement(E,null),t.createElement(i,{dataKey:"y"}),t.createElement(v,null)))},args:{...y(m),dataKey:"pv",domain:[0,300],type:"number",allowDataOverflow:!0,tickMargin:20,angle:45,width:"120",label:{value:"The Axis Label",position:"center",angle:90}}},L=r=>{const{x:a,y:k,payload:C,padding:e}=r;return t.createElement("g",{transform:`translate(${a},${k})`},t.createElement("text",{x:0,y:0,dy:5,textAnchor:"end",fill:"#666",fontSize:"12"},C.value),e&&typeof e=="object"&&"top"in e&&t.createElement("text",{x:-5,y:0,dy:5,textAnchor:"end",fill:"#e74c3c",fontSize:"8"},"T:",e.top," B:",e.bottom),e&&typeof e=="object"&&"top"in e&&e.top>10&&t.createElement("circle",{cx:-30,cy:0,r:3,fill:"#e74c3c",opacity:.7}),e&&typeof e=="string"&&t.createElement("text",{x:-5,y:0,dy:15,textAnchor:"end",fill:"#e74c3c",fontSize:"8"},e))},n={render:r=>{const a=[{category:"Product A",value:400,target:450},{category:"Product B",value:300,target:350},{category:"Product C",value:200,target:250},{category:"Product D",value:278,target:300},{category:"Product E",value:189,target:220}];return t.createElement(h,{width:"100%",height:500},t.createElement(A,{data:a},t.createElement(x,{strokeDasharray:"3 3"}),t.createElement(f,{dataKey:"category"}),t.createElement(s,{...r,tick:t.createElement(L,null),width:100}),t.createElement(i,{type:"monotone",dataKey:"value",stroke:"#3498db",name:"Actual"}),t.createElement(i,{type:"monotone",dataKey:"target",stroke:"#e74c3c",strokeDasharray:"5 5",name:"Target"}),t.createElement(v,null),t.createElement(E,null)))},args:{...y(m),padding:{top:25,bottom:35},width:100,tickMargin:10}},Mt=["API","YAxisCustomTickWithPadding"];var p,c,l;o.parameters={...o.parameters,docs:{...(p=o.parameters)==null?void 0:p.docs,source:{originalSource:`{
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
}`,...(l=(c=o.parameters)==null?void 0:c.docs)==null?void 0:l.source}}};var d,g,u;n.parameters={...n.parameters,docs:{...(d=n.parameters)==null?void 0:d.docs,source:{originalSource:`{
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
}`,...(u=(g=n.parameters)==null?void 0:g.docs)==null?void 0:u.source}}};export{o as API,n as YAxisCustomTickWithPadding,Mt as __namedExportsOrder,jt as default};
