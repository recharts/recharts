import{R as t}from"./iframe-DW526MEP.js";import{g as y}from"./utils-ePvtT4un.js";import{Y as m}from"./YAxisArgs-I2w3cHIn.js";import{Y as s}from"./YAxis-Cp3wBVgi.js";import{R as h}from"./zIndexSlice-BuXOsYUm.js";import{L as A}from"./LineChart-CiQJM_oZ.js";import{c as w}from"./Coordinate-geWwP0Ct.js";import{C as x}from"./CartesianGrid-CT_c7la5.js";import{X as f}from"./XAxis-BHemFM5W.js";import{L as E}from"./Legend-CZeqmz_N.js";import{L as i}from"./Line-CjXPZObC.js";import{T as v}from"./Tooltip-AGulRQ4h.js";import"./preload-helper-Dp1pzeXC.js";import"./resolveDefaultProps-DPQx-TT-.js";import"./get-cmkoey9f.js";import"./Label-StUx6drn.js";import"./Text-CoYT9cqG.js";import"./ZIndexLayer-8McWmhTy.js";import"./index-DWPBd3i-.js";import"./index-Cy0wBl3y.js";import"./PolarUtils-CTnnDHZv.js";import"./polarAxisSelectors-CXHM-IUH.js";import"./redux-toolkit.esm-0De43w1e.js";import"./axisSelectors-Dbmecuay.js";import"./diverging-CoGO5YnL.js";import"./CartesianAxis-G5TACg_m.js";import"./Layer-CRiwPzwz.js";import"./types-Dmrlnlkv.js";import"./getClassNameFromUnknown-Jg1grEQN.js";import"./renderedTicksSlice-bwHkRj0d.js";import"./index-CYYu7S4W.js";import"./index-Dv7npdy9.js";import"./isBuffer-4us00J3R.js";import"./RechartsWrapper-YBpA41H_.js";import"./index-CsrZZ_zF.js";import"./fillDefinitions-BFQqTcMD.js";import"./CartesianChart-Djvb03Fq.js";import"./chartDataContext-B4WNEP4W.js";import"./CategoricalChart-CQeJqlfL.js";import"./Symbols-Bg34TerX.js";import"./symbol-zCgG2tcX.js";import"./path-BBMZd4YL.js";import"./getUniqPayload-BVC67vtK.js";import"./uniqBy-BkoGgXu1.js";import"./iteratee-BPRxDx8f.js";import"./isArguments-D_mRQkS-.js";import"./getRadiusAndStrokeWidthFromDot-BJsWYVNI.js";import"./Curve-OYZ7g0vV.js";import"./step-FMnmXl-r.js";import"./useZoomAwareAnimation-D9s8jrA5.js";import"./dataEntryStyles-BPHk6Qbq.js";import"./ActivePoints-X3E8bzGo.js";import"./Dot-CSd5jRk5.js";import"./activeStyles-DYhY8xvU.js";import"./useAnimationId-BV59BaLP.js";import"./ErrorBarContext-C_KDgTYM.js";import"./SetGraphicalItem-BWxDUOSB.js";import"./ActiveShapeUtils-DGSU0Jes.js";import"./useEffectiveDataKey-BLLfRAuF.js";import"./Cross-BWrI1uAz.js";import"./Rectangle-AsLuRiz9.js";import"./util-Dxo8gN5i.js";import"./Sector-C3iRuBA1.js";const jt={component:s,argTypes:m},b=r=>{if(r==="auto"||typeof r=="number")return r;const a=parseInt(r,10);return Number.isNaN(a)?120:a},o={render:r=>{const a=b(r.width);return t.createElement(h,{width:"100%",height:500},t.createElement(A,{width:600,height:300,data:w},t.createElement(x,{strokeDasharray:"3 3"}),t.createElement(f,null),t.createElement(s,{...r,width:a}),t.createElement(E,null),t.createElement(i,{dataKey:"y"}),t.createElement(v,null)))},args:{...y(m),dataKey:"pv",domain:[0,300],type:"number",allowDataOverflow:!0,tickMargin:20,angle:45,width:"120",label:{value:"The Axis Label",position:"center",angle:90}}},L=r=>{const{x:a,y:k,payload:C,padding:e}=r;return t.createElement("g",{transform:`translate(${a},${k})`},t.createElement("text",{x:0,y:0,dy:5,textAnchor:"end",fill:"#666",fontSize:"12"},C.value),e&&typeof e=="object"&&"top"in e&&t.createElement("text",{x:-5,y:0,dy:5,textAnchor:"end",fill:"#e74c3c",fontSize:"8"},"T:",e.top," B:",e.bottom),e&&typeof e=="object"&&"top"in e&&e.top>10&&t.createElement("circle",{cx:-30,cy:0,r:3,fill:"#e74c3c",opacity:.7}),e&&typeof e=="string"&&t.createElement("text",{x:-5,y:0,dy:15,textAnchor:"end",fill:"#e74c3c",fontSize:"8"},e))},n={render:r=>{const a=[{category:"Product A",value:400,target:450},{category:"Product B",value:300,target:350},{category:"Product C",value:200,target:250},{category:"Product D",value:278,target:300},{category:"Product E",value:189,target:220}];return t.createElement(h,{width:"100%",height:500},t.createElement(A,{data:a},t.createElement(x,{strokeDasharray:"3 3"}),t.createElement(f,{dataKey:"category"}),t.createElement(s,{...r,tick:t.createElement(L,null),width:100}),t.createElement(i,{type:"monotone",dataKey:"value",stroke:"#3498db",name:"Actual"}),t.createElement(i,{type:"monotone",dataKey:"target",stroke:"#e74c3c",strokeDasharray:"5 5",name:"Target"}),t.createElement(v,null),t.createElement(E,null)))},args:{...y(m),padding:{top:25,bottom:35},width:100,tickMargin:10}},Mt=["API","YAxisCustomTickWithPadding"];var p,c,l;o.parameters={...o.parameters,docs:{...(p=o.parameters)==null?void 0:p.docs,source:{originalSource:`{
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
