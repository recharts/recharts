import{R as t}from"./iframe-CFz3XxIi.js";import{g as y}from"./utils-ePvtT4un.js";import{Y as m}from"./YAxisArgs-I2w3cHIn.js";import{Y as s}from"./YAxis-C9Fqw8X3.js";import{R as h}from"./zIndexSlice-DcOdJCFF.js";import{L as A}from"./LineChart-CUcO4_P_.js";import{c as w}from"./Coordinate-geWwP0Ct.js";import{C as x}from"./CartesianGrid-D8XWX8dU.js";import{X as f}from"./XAxis-DKhWbPq2.js";import{L as E}from"./Legend-DbH0k0QU.js";import{L as i}from"./Line-flMhfv3_.js";import{T as v}from"./Tooltip-BNioBCNv.js";import"./preload-helper-Dp1pzeXC.js";import"./resolveDefaultProps-DignaPzi.js";import"./get-cmkoey9f.js";import"./Label-DNX4UgvP.js";import"./Text-Cy2aVMR_.js";import"./ZIndexLayer-S5FQWUTI.js";import"./index-mgJbNfuc.js";import"./index-BnbZfij5.js";import"./PolarUtils-CTnnDHZv.js";import"./polarAxisSelectors-DhGKSWJp.js";import"./redux-toolkit.esm-Xi5HZpkf.js";import"./axisSelectors-DvDNH-p_.js";import"./diverging-Dyg3k455.js";import"./CartesianAxis-BpdNZYSI.js";import"./Layer-DX2_EdRe.js";import"./types-B9Aji4Dh.js";import"./getClassNameFromUnknown-Jg1grEQN.js";import"./renderedTicksSlice-DGtTVD_8.js";import"./index-C3v2LBYD.js";import"./index-DmWqShtL.js";import"./isBuffer-4us00J3R.js";import"./RechartsWrapper-uxOT7Fu9.js";import"./index-F4vUHq70.js";import"./fillDefinitions-BqeGUzQu.js";import"./CartesianChart-D6U18emK.js";import"./chartDataContext-C8jA4_nw.js";import"./CategoricalChart-DfHUms9A.js";import"./Symbols-CQc3xfHC.js";import"./symbol-CPLY1qtz.js";import"./path-BBMZd4YL.js";import"./getUniqPayload-Cd_U0SKp.js";import"./uniqBy-c2fIummw.js";import"./iteratee-EuBtGVgq.js";import"./isArguments-D_mRQkS-.js";import"./getRadiusAndStrokeWidthFromDot-D1VdBoYM.js";import"./Curve-CLn2ebgz.js";import"./step-9iU2A5CZ.js";import"./useZoomAwareAnimation-CMVkx_ne.js";import"./dataEntryStyles-nQT_r8ZF.js";import"./ActivePoints-a5sFZbQW.js";import"./Dot-gxUASLNJ.js";import"./activeStyles-e3AZqyGv.js";import"./useAnimationId-b8Uq6vh3.js";import"./ErrorBarContext-LaCUNn72.js";import"./SetGraphicalItem-Dxapk-En.js";import"./ActiveShapeUtils-Cj3Kf7Nl.js";import"./useEffectiveDataKey-Ds7Kq1Ok.js";import"./Cross-BG17ScaL.js";import"./Rectangle-DwYh5XH2.js";import"./util-Dxo8gN5i.js";import"./Sector-D9V2vhdo.js";const jt={component:s,argTypes:m},b=r=>{if(r==="auto"||typeof r=="number")return r;const a=parseInt(r,10);return Number.isNaN(a)?120:a},o={render:r=>{const a=b(r.width);return t.createElement(h,{width:"100%",height:500},t.createElement(A,{width:600,height:300,data:w},t.createElement(x,{strokeDasharray:"3 3"}),t.createElement(f,null),t.createElement(s,{...r,width:a}),t.createElement(E,null),t.createElement(i,{dataKey:"y"}),t.createElement(v,null)))},args:{...y(m),dataKey:"pv",domain:[0,300],type:"number",allowDataOverflow:!0,tickMargin:20,angle:45,width:"120",label:{value:"The Axis Label",position:"center",angle:90}}},L=r=>{const{x:a,y:k,payload:C,padding:e}=r;return t.createElement("g",{transform:`translate(${a},${k})`},t.createElement("text",{x:0,y:0,dy:5,textAnchor:"end",fill:"#666",fontSize:"12"},C.value),e&&typeof e=="object"&&"top"in e&&t.createElement("text",{x:-5,y:0,dy:5,textAnchor:"end",fill:"#e74c3c",fontSize:"8"},"T:",e.top," B:",e.bottom),e&&typeof e=="object"&&"top"in e&&e.top>10&&t.createElement("circle",{cx:-30,cy:0,r:3,fill:"#e74c3c",opacity:.7}),e&&typeof e=="string"&&t.createElement("text",{x:-5,y:0,dy:15,textAnchor:"end",fill:"#e74c3c",fontSize:"8"},e))},n={render:r=>{const a=[{category:"Product A",value:400,target:450},{category:"Product B",value:300,target:350},{category:"Product C",value:200,target:250},{category:"Product D",value:278,target:300},{category:"Product E",value:189,target:220}];return t.createElement(h,{width:"100%",height:500},t.createElement(A,{data:a},t.createElement(x,{strokeDasharray:"3 3"}),t.createElement(f,{dataKey:"category"}),t.createElement(s,{...r,tick:t.createElement(L,null),width:100}),t.createElement(i,{type:"monotone",dataKey:"value",stroke:"#3498db",name:"Actual"}),t.createElement(i,{type:"monotone",dataKey:"target",stroke:"#e74c3c",strokeDasharray:"5 5",name:"Target"}),t.createElement(v,null),t.createElement(E,null)))},args:{...y(m),padding:{top:25,bottom:35},width:100,tickMargin:10}},Mt=["API","YAxisCustomTickWithPadding"];var p,c,l;o.parameters={...o.parameters,docs:{...(p=o.parameters)==null?void 0:p.docs,source:{originalSource:`{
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
